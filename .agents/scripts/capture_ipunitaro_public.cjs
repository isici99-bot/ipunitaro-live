const fs = require("fs");
const path = require("path");
const http = require("http");
const { spawn } = require("child_process");
const WebSocket = require("ws");

const chromium = "/repl/tools/bin/chromium";
const outputDir = path.resolve(".agents/outputs/ipunitaro_captures");
const port = 9222;
const viewport = { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false };

fs.mkdirSync(outputDir, { recursive: true });

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (response) => {
      let body = "";
      response.on("data", (chunk) => (body += chunk));
      response.on("end", () => resolve(JSON.parse(body)));
    }).on("error", reject);
  });
}

async function waitForDebugger() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      return await getJson(`http://127.0.0.1:${port}/json/version`);
    } catch {
      await sleep(100);
    }
  }
  throw new Error("Chromium remote debugging endpoint did not start");
}

class Cdp {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    socket.on("message", (raw) => {
      const message = JSON.parse(raw.toString());
      if (message.id && this.pending.has(message.id)) {
        const pending = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(JSON.stringify(message.error)));
        else pending.resolve(message.result);
      } else {
        this.events.push(message);
      }
    });
  }

  command(method, params = {}, sessionId) {
    const id = this.nextId++;
    const message = { id, method, params };
    if (sessionId) message.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify(message));
    });
  }
}

async function main() {
  const browser = spawn(chromium, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    `--window-size=${viewport.width},${viewport.height}`,
    `--remote-debugging-port=${port}`,
    "--user-data-dir=/tmp/ipunitaro-public-capture",
    "about:blank",
  ], { stdio: "ignore" });

  let socket;
  try {
    const version = await waitForDebugger();
    socket = new WebSocket(version.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.once("open", resolve);
      socket.once("error", reject);
    });
    const cdp = new Cdp(socket);
    const created = await cdp.command("Target.createTarget", { url: "about:blank" });
    const attached = await cdp.command("Target.attachToTarget", {
      targetId: created.targetId,
      flatten: true,
    });
    const sessionId = attached.sessionId;
    await cdp.command("Page.enable", {}, sessionId);
    await cdp.command("Runtime.enable", {}, sessionId);
    await cdp.command("Emulation.setDeviceMetricsOverride", viewport, sessionId);

    async function evaluate(expression) {
      const result = await cdp.command("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      }, sessionId);
      if (result.exceptionDetails) {
        throw new Error(result.exceptionDetails.text || "Runtime evaluation failed");
      }
      return result.result?.value;
    }

    async function navigate(url) {
      await cdp.command("Page.navigate", { url }, sessionId);
      await sleep(3500);
      return evaluate("location.href");
    }

    async function capture(name, note, targetSession = sessionId) {
      const evaluateTarget = async (expression) => {
        const result = await cdp.command("Runtime.evaluate", {
          expression,
          returnByValue: true,
          awaitPromise: true,
        }, targetSession);
        if (result.exceptionDetails) {
          throw new Error(result.exceptionDetails.text || "Runtime evaluation failed");
        }
        return result.result?.value;
      };
      const url = await evaluateTarget("location.href");
      const title = await evaluateTarget("document.title");
      const dimensions = await evaluateTarget(`({
        width: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth, ${viewport.width}),
        height: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, ${viewport.height})
      })`);
      const file = path.join(outputDir, `${name}.png`);
      const image = await cdp.command("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: 0,
          width: Math.min(dimensions.width, 1600),
          height: Math.min(dimensions.height, 4200),
          scale: 1,
        },
      }, targetSession);
      fs.writeFileSync(file, Buffer.from(image.data, "base64"));
      const metadata = {
        file,
        url,
        title,
        capturedAtUtc: new Date().toISOString(),
        note,
        browserChromeIncluded: false,
        pcClockIncluded: false,
        viewport,
      };
      fs.writeFileSync(file.replace(/\.png$/, ".json"), JSON.stringify(metadata, null, 2));
      console.log(JSON.stringify(metadata));
    }

    await navigate("https://ipunitaro.com/");
    const homeText = await evaluate("document.body.innerText");
    const homeControls = await evaluate(`Array.from(document.querySelectorAll("a,button")).map((el) => ({
      tag: el.tagName,
      text: (el.innerText || el.getAttribute("aria-label") || "").trim(),
      href: el.href || ""
    })).filter((x) => x.text || x.href)`);
    fs.writeFileSync(path.join(outputDir, "home-dom.json"), JSON.stringify({
      url: await evaluate("location.href"),
      capturedAtUtc: new Date().toISOString(),
      text: homeText,
      controls: homeControls,
    }, null, 2));
    await capture("01-home", "실제 공개 URL의 초기 화면과 하단 사업자 정보가 포함된 전체 페이지 캡처");

    await navigate("https://ipunitaro.com/refund-policy");
    await capture("02-refund-policy", "실제 공개 URL의 이용약관 및 환불규정 전체 페이지 캡처");

    await navigate("https://ipunitaro.com/");
    const openedModal = await evaluate(`(() => {
      const button = Array.from(document.querySelectorAll("button")).find((el) =>
        (el.innerText || "").includes("리딩 이용권 구매하기")
      );
      if (!button) return false;
      button.click();
      return true;
    })()`);
    await sleep(1200);
    await capture("03-product-selection", openedModal
      ? "실제 공개 URL에서 상품 선택 모달을 열어 캡처; 결제 제출 전 상태"
      : "상품 선택 버튼을 찾지 못해 홈 화면만 캡처");

    const clickedCheckout = await evaluate(`(() => {
      const button = Array.from(document.querySelectorAll("button")).find((el) =>
        (el.innerText || "").includes("지금 결제하기")
      );
      if (!button) return false;
      localStorage.setItem("checkout_package", JSON.stringify({
        code: "SINGLE_1",
        name: "타로 리딩 1회",
        price: 1900,
        credits: 1
      }));
      window.location.href = "/toss-checkout";
      return true;
    })()`);
    await sleep(3500);
    const checkoutUrl = await evaluate("location.href");
    if (clickedCheckout && checkoutUrl.includes("toss-checkout")) {
      await capture("04-toss-checkout-before-submit", "토스 결제 페이지 진입 후 주문·결제수단·약관동의 영역을 확인하는 제출 전 캡처");
      const checkoutText = await evaluate("document.body.innerText");
      const checkoutControls = await evaluate(`Array.from(document.querySelectorAll("a,button,input,label")).map((el) => ({
        tag: el.tagName,
        type: el.type || "",
        text: (el.innerText || el.getAttribute("aria-label") || el.placeholder || "").trim(),
        checked: "checked" in el ? el.checked : undefined
      })).filter((x) => x.text || x.type)`);
      fs.writeFileSync(path.join(outputDir, "checkout-dom.json"), JSON.stringify({
        url: checkoutUrl,
        capturedAtUtc: new Date().toISOString(),
        text: checkoutText,
        controls: checkoutControls,
      }, null, 2));

      const checkedAgreement = await evaluate(`(() => {
        const checkbox = document.querySelector('input[type="checkbox"]');
        if (!checkbox) return false;
        if (!checkbox.checked) checkbox.click();
        return checkbox.checked;
      })()`);
      await sleep(500);
      await capture("05-toss-checkout-agreement", checkedAgreement
        ? "약관 및 환불 정책 필수 동의만 선택한 상태; 결제 버튼 미클릭"
        : "약관 체크박스를 찾지 못한 상태; 결제 버튼 미클릭");

      const initiatedPayment = await evaluate(`(() => {
        const button = Array.from(document.querySelectorAll("button")).find((el) =>
          (el.innerText || "").includes("1,900") && (el.innerText || "").includes("결제하기")
        );
        if (!button || button.disabled) return false;
        button.click();
        return true;
      })()`);
      await sleep(5000);
      const targets = await cdp.command("Target.getTargets");
      const newPageTargets = (targets.targetInfos || []).filter((target) =>
        target.type === "page" && target.targetId !== created.targetId
      );
      fs.writeFileSync(path.join(outputDir, "payment-targets.json"), JSON.stringify({
        initiatedPayment,
        capturedAtUtc: new Date().toISOString(),
        targets: newPageTargets.map(({ targetId, url, title, type }) => ({ targetId, url, title, type })),
      }, null, 2));
      if (newPageTargets.length) {
        const paymentTarget = newPageTargets[newPageTargets.length - 1];
        const paymentSession = (await cdp.command("Target.attachToTarget", {
          targetId: paymentTarget.targetId,
          flatten: true,
        })).sessionId;
        await cdp.command("Page.enable", {}, paymentSession);
        await cdp.command("Runtime.enable", {}, paymentSession);
        await cdp.command("Emulation.setDeviceMetricsOverride", viewport, paymentSession);
        await sleep(2500);
        await capture("06-toss-card-window", "토스 결제창 진입 시도 후 입력 전 상태; 카드번호·본인정보·인증·승인 미진행", paymentSession);
      } else {
        await capture("06-toss-card-window", "카드 결제창 새 탭/팝업이 생성되지 않은 상태; 입력·인증·승인 미진행");
      }
    } else {
      console.log(JSON.stringify({ clickedCheckout, checkoutUrl, note: "Checkout route was not entered." }));
    }
  } finally {
    if (socket) socket.close();
    browser.kill("SIGTERM");
  }
}

main().catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});