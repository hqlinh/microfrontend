import { createModuleFederationConfig } from "@module-federation/modern-js";

export default createModuleFederationConfig({
  name: "host",
  remotes: {
    app1: "app1@http://localhost:3001/static/remoteEntry.js",
  },
  manifest: {
    filePath: "static",
  },
  filename: "static/remoteEntry.js",
  exposes: {
    "./store": "./src/store.ts",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
  shareStrategy: "loaded-first",
});
