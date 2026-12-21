// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import Image, { size } from "../opengraph-image";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("marketing opengraph-image", () => {
  it("renders a valid 1200x630 PNG without external fetches", async () => {
    const realFetch = globalThis.fetch;
    const externalFetches: string[] = [];
    vi.stubGlobal("fetch", (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      if (!url.startsWith("data:")) {
        externalFetches.push(url);
        return Promise.reject(new Error(`unexpected external fetch: ${url}`));
      }
      return realFetch(input, init);
    });

    expect(size).toEqual({ width: 1200, height: 630 });

    const response = await Image();
    expect(response.headers.get("content-type")).toContain("image/png");
    const bytes = new Uint8Array(await response.arrayBuffer());
    expect(Array.from(bytes.slice(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
    expect(externalFetches).toEqual([]);
  });
});
