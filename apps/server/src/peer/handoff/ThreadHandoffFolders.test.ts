import { describe, expect, it } from "@effect/vitest";

import { pairedPaths, parseFolderPairs } from "./ThreadHandoff.ts";

describe("pairedPaths", () => {
  const pairs = parseFolderPairs(
    JSON.stringify({ pairs: [["/Users/me/Codebases/eligibilty", "/home/me/eligibility/"]] }),
  );

  it("maps a synced folder both ways", () => {
    expect([...pairedPaths("/Users/me/Codebases/eligibilty", pairs)]).toEqual([
      "/home/me/eligibility",
    ]);
    expect([...pairedPaths("/home/me/eligibility", pairs)]).toEqual([
      "/Users/me/Codebases/eligibilty",
    ]);
  });

  it("maps a folder inside a synced folder", () => {
    expect([...pairedPaths("/Users/me/Codebases/eligibilty/api/", pairs)]).toEqual([
      "/home/me/eligibility/api",
    ]);
  });

  it("ignores lookalike prefixes and unpaired folders", () => {
    expect(pairedPaths("/Users/me/Codebases/eligibilty-old", pairs).size).toBe(0);
    expect(pairedPaths("/Users/me/other", pairs).size).toBe(0);
  });

  it("reads nothing from a malformed file", () => {
    expect(parseFolderPairs("not json")).toEqual([]);
    expect(parseFolderPairs(JSON.stringify({ pairs: [["only-one"]] }))).toEqual([]);
  });
});
