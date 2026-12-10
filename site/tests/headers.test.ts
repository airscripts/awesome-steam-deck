import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

const headers = await readFile(
  new URL("../public/_headers", import.meta.url),
  "utf8",
);

describe("Cloudflare Pages headers", () => {
  it("ships strict transport security for every path", () => {
    expect(headers).toMatch(
      /^\/\*\n {2}Strict-Transport-Security: max-age=63072000$/m,
    );
  });

  it("caches fingerprinted assets as immutable", () => {
    expect(headers).toMatch(
      /^\/_astro\/\*\n {2}Cache-Control: public, max-age=31536000, immutable$/m,
    );
  });
});
