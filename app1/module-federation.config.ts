import { createModuleFederationConfig } from "@module-federation/modern-js";

export default createModuleFederationConfig({
  name: "app1",
  filename: "static/remoteEntry.js",
  manifest: {
    filePath: "static",
  },
  exposes: {
    ".": "./src/components/ProviderComponent.tsx",
  },
  remotes: {
    host: "host@http://localhost:8080/static/remoteEntry.js",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
