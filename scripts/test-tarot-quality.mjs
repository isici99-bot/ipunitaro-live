import { build } from "esbuild";

const result = await build({
  entryPoints: ["client/src/lib/tarot-quality.test.ts"],
  bundle: true, platform: "node", format: "esm", write: false,
  plugins: [{
    name: "test-image-imports",
    setup(build) {
      build.onResolve({ filter: /^@assets\// }, args => ({ path: args.path, namespace: "test-image" }));
      build.onLoad({ filter: /.*/, namespace: "test-image" }, args => ({
        contents: `export default ${JSON.stringify(args.path)}`, loader: "js",
      }));
    },
  }],
});
await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
