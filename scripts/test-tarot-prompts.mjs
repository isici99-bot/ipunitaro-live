// Offline only: all provider keys are compile-time dummy constants; both SDK and
// fetch are replaced. No environment secret is inspected and no HTTP is sent.
import { build } from "esbuild";
import assert from "node:assert/strict";

const options = { bundle: true, platform: "node", format: "esm", write: false };
const load = async result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text + "\n//# sourceURL=offline-tarot-tests.mjs").toString("base64")}`);
await load(await build({
  ...options, entryPoints: ["server/tarot-prompts.test.ts"],
  plugins: [{
    name: "image-path-fixtures",
    setup(build) {
      build.onResolve({ filter: /^@assets\// }, args => ({ path: args.path, namespace: "image" }));
      build.onLoad({ filter: /.*/, namespace: "image" }, args => ({
        contents: `export default ${JSON.stringify(args.path)}`, loader: "js",
      }));
    },
  }],
}));
const originalFetch = globalThis.fetch;
const calls = [];
const fixture = "OFFLINE_RESPONSE_FIXTURE";
globalThis.__tarotTestOpenAI = async (...args) => {
  calls.push(args);
  return { choices: [{ message: { content: fixture } }] };
};
try {
  globalThis.fetch = async () => { throw new Error("Unexpected network request"); };
  for (const provider of ["openai", "gemini"]) {
    const sdk = await load(await build({
      ...options, entryPoints: ["server/openai-tarot.ts"],
      define: {
        "process.env.OPENAI_API_KEY": provider === "openai" ? '"offline-dummy"' : "undefined",
        "process.env.GEMINI_API_KEY": '"offline-dummy"',
      },
      plugins: [{
        name: "offline-sdk",
        setup(build) {
          build.onResolve({ filter: /^openai$/ }, () => ({ path: "offline-sdk", namespace: "mock" }));
          build.onLoad({ filter: /.*/, namespace: "mock" }, () => ({
            contents: "export default class { chat = { completions: { create: (...args) => globalThis.__tarotTestOpenAI(...args) } }; }",
            loader: "js",
          }));
        },
      }],
    }));
    const cards = ["The High Priestess", "The Moon", "Knight of Pentacles", "Justice"]
      .map((name, positionIndex) => ({ name, positionIndex, position: "upright" }));
    let geminiCalls = 0;
    if (provider === "gemini") globalThis.fetch = async (url, options) => {
      assert.equal(url, "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent");
      const body = JSON.parse(options.body);
      assert.equal(body.generationConfig.maxOutputTokens, 5000);
      assert.ok(body.systemInstruction.parts[0].text.includes("all upright"));
      assert.equal(JSON.parse(body.contents[0].parts[0].text).spread.length, 4);
      geminiCalls++;
      return { ok: true, json: async () => ({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: fixture }] } }] }) };
    };
    for (const language of ["ko", "en", "ja", "zh"]) {
      const response = await sdk.generateTarotInterpretation({
        cards, language, userQuestion: "Offline question", situation: "Offline context",
        isSubscribed: false, requireAI: true,
      });
      assert.equal(response, fixture);
    }
    if (provider === "openai") {
      assert.equal(calls.length, 4);
      for (const [body, options] of calls) {
        assert.equal(body.model, "gpt-4o");
        assert.equal(body.temperature, 0.8);
        assert.equal(body.max_tokens, 3000);
        assert.deepEqual(options, { timeout: 60000, maxRetries: 0 });
        assert.equal(body.messages[0].role, "system");
        assert.ok(body.messages[0].content.includes("all upright"));
        assert.equal(JSON.parse(body.messages[1].content).spread.length, 4);
      }
    } else assert.equal(geminiCalls, 4);
    await assert.rejects(sdk.generateTarotInterpretation({
      cards: cards.slice(0, 3), language: "ko", isSubscribed: false, requireAI: true,
    }), /Exactly four/);
    assert.equal(provider === "openai" ? calls.length : geminiCalls, 4);
    if (provider === "gemini") {
      globalThis.fetch = async () => ({ ok: false });
      await assert.rejects(sdk.generateTarotInterpretation({
        cards, language: "ko", isSubscribed: false, requireAI: true,
      }), /AI service unavailable/);
    }
  }
} finally {
  globalThis.fetch = originalFetch;
  delete globalThis.__tarotTestOpenAI;
}
console.log("PASS: mocked OpenAI/Gemini receive revised prompts in all four languages; model/settings unchanged");
console.log("PASS: invalid input makes no provider call; requireAI errors still propagate (no fabricated success)");
