import type { Express, RequestHandler } from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // Development mode
      maxAge: sessionTtl,
    },
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());

  // Development mock login
  app.get("/api/login", async (req, res) => {
    // Create a mock user for development
    const mockUser = {
      id: "dev-user-123",
      email: "dev@example.com",
      firstName: "개발자",
      lastName: "테스트",
      profileImageUrl: "https://replit.com/public/images/mark.png",
    };

    // Store user in database
    await storage.upsertUser(mockUser);

    // Set session
    (req.session as any).user = {
      claims: {
        sub: mockUser.id,
        email: mockUser.email,
        first_name: mockUser.firstName,
        last_name: mockUser.lastName,
        profile_image_url: mockUser.profileImageUrl,
      },
      expires_at: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
    };

    res.redirect("/");
  });

  app.get("/api/logout", (req, res) => {
    req.session.destroy(() => {
      res.redirect("/");
    });
  });

  // API endpoint to get current user
  app.get("/api/user", (req, res) => {
    const session = req.session as any;
    
    if (!session.user || !session.user.expires_at) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const now = Math.floor(Date.now() / 1000);
    if (now > session.user.expires_at) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = {
      id: session.user.claims.sub,
      email: session.user.claims.email,
      firstName: session.user.claims.first_name,
      lastName: session.user.claims.last_name,
      displayName: `${session.user.claims.first_name || ''} ${session.user.claims.last_name || ''}`.trim() || session.user.claims.email,
    };

    res.json(user);
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const session = req.session as any;
  
  if (!session.user || !session.user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now > session.user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  req.user = session.user;
  return next();
};