import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The stained-glass colours belong to PageHeader only (AGENTS.md › Brand): they are defined in
 * globals.css, painted by GlassLight or RoseWindow, and those are rendered by PageHeader alone.
 */
const SRC = join(__dirname, "..");
const files = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((file) => /\.(tsx?|css|mdx?)$/.test(file) && !file.endsWith("glass.test.ts"))
  .map((file) => ({ path: relative(SRC, join(SRC, file)), text: readFileSync(join(SRC, file), "utf8") }));

describe("stained-glass colours", () => {
  it("are only defined in globals.css and used by the stained-glass components", () => {
    const users = files.filter(({ text }) => /--glass-|glass-(blue|amber|rose|mint)/.test(text)).map(({ path }) => path);
    expect(users.sort()).toEqual(["app/globals.css", "components/molecules/GlassLight.tsx", "components/molecules/RoseWindow.tsx"]);
  });

  it.each(["GlassLight", "RoseWindow"])("%s is only rendered by PageHeader", (component) => {
    const users = files.filter(({ text }) => text.includes(`@/components/molecules/${component}`)).map(({ path }) => path);
    expect(users).toEqual(["components/organisms/PageHeader.tsx"]);
  });
});
