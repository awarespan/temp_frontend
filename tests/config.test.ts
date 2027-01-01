import { afterEach, describe, expect, it, vi } from "vitest";
import { formatWsUrl, getInitialConfig } from "../src/services/config";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("node-hosted portal configuration", () => {
  it("targets the node serving the portal and inherits its HTTPS port", () => {
    vi.stubEnv("VITE_PI_HOST", "");
    vi.stubEnv("VITE_PI_PORT", "");
    vi.stubEnv("VITE_PI_GATEWAY_PORT", "");
    vi.stubEnv("VITE_PI_USE_SSL", undefined);
    vi.stubEnv("VITE_PI_NODE_ID", "");
    vi.stubEnv("VITE_MOCK_MODE", "false");
    vi.stubGlobal("window", {
      location: {
        hostname: "node.example.test",
        port: "4443",
        protocol: "https:",
      },
    });
    const config = getInitialConfig();
    expect(config.piHost).toBe("node.example.test");
    expect(config.gatewayPort).toBe(4443);
    expect(config.useSsl).toBe(true);
    expect(config.mockMode).toBe(false);
    expect(formatWsUrl(config, "/health")).toBe(
      "wss://node.example.test:8766/health",
    );
  });

  it("retains explicit node endpoint overrides", () => {
    vi.stubEnv("VITE_PI_HOST", "edge.internal");
    vi.stubEnv("VITE_PI_GATEWAY_PORT", "9443");
    vi.stubEnv("VITE_PI_USE_SSL", "false");
    vi.stubEnv("VITE_MOCK_MODE", "false");
    vi.stubGlobal("window", {
      location: {
        hostname: "portal.example.test",
        port: "443",
        protocol: "https:",
      },
    });
    const config = getInitialConfig();
    expect(config.piHost).toBe("edge.internal");
    expect(config.gatewayPort).toBe(9443);
    expect(config.useSsl).toBe(false);
  });
});
