/// <reference types="vite/client" />
/// <reference types="@vitest/browser-playwright" />
import Alert from "./Alert.svelte";
import ErrorSummary from "./ErrorSummary.svelte";

import { createRawSnippet } from "svelte";

import { describe, expect, it, onTestFinished } from "vitest";
import { cdp, page } from "vitest/browser";

import "@a-novel-kit/uikit-tokens/tokens.css";

import { render } from "@testing-library/svelte";

describe("Alert presentation", () => {
  it("marks a focused error summary by widening only the leading accent", async () => {
    const { getByRole } = render(ErrorSummary, {
      errors: [{ id: "title", href: "#title", message: "Give the project a title." }],
    });
    const summary = getByRole("alert");
    const alert = getByRole("presentation");
    const resting = getComputedStyle(alert).backgroundImage;
    const link = getByRole("link");
    const start = link.getBoundingClientRect().left;

    summary.focus({ focusVisible: true });
    expect(summary.matches(":focus-visible")).toBe(true);
    expect(getComputedStyle(summary).outlineStyle).toBe("none");
    expect(getComputedStyle(alert).backgroundImage).toMatch(/to right, .+ 6px, .+ 6px/);
    expect(link.getBoundingClientRect().left).toBe(start);
    link.focus({ focusVisible: true });
    expect(getComputedStyle(link).outlineStyle).toBe("solid");
    expect(getComputedStyle(alert).backgroundImage).toBe(resting);
  });

  it.each(["ltr", "rtl"] as const)("keeps the %s summary in place in forced colors", async (dir) => {
    const { getByRole } = render(ErrorSummary, {
      dir,
      errors: [{ id: "title", href: "#title", message: "Give the project a title." }],
    });
    const summary = getByRole("alert");
    const alert = getByRole("presentation");
    const link = getByRole("link");
    const start = link.getBoundingClientRect().left;

    const session = cdp();
    onTestFinished(async () => {
      await session.send("Emulation.setEmulatedMedia", { features: [] });
    });
    await session.send("Emulation.setEmulatedMedia", { features: [{ name: "forced-colors", value: "active" }] });

    expect(getComputedStyle(alert).borderInlineStartWidth).toBe("3px");
    expect(link.getBoundingClientRect().left).toBe(start);
    summary.focus({ focusVisible: true });
    expect(getComputedStyle(alert).borderInlineStartWidth).toBe("6px");
    expect(link.getBoundingClientRect().left).toBe(start);
  });

  it.each([320, 1100])("centers the icon on the title's first line, above wrapped content at %ipx", async (width) => {
    await page.viewport(width, 800);
    const { getByRole, rerender } = render(Alert, {
      tone: "error",
      title: "Account information is temporarily unavailable",
      children: createRawSnippet(() => ({ render: () => "<span>The service could not be reached.</span>" })),
      actions: createRawSnippet(() => ({ render: () => '<button type="button">Try again</button>' })),
    });
    const alert = getByRole("alert");

    for (const dir of ["ltr", "rtl"] as const) {
      await rerender({ dir });
      const icon = alert.querySelector('[aria-hidden="true"]')!.getBoundingClientRect();
      const title = alert.querySelector("strong")!;
      const firstLine = title.getBoundingClientRect().y + parseFloat(getComputedStyle(title).lineHeight) / 2;
      expect(icon.y + icon.height / 2).toBeCloseTo(firstLine, 0);
      expect(alert.scrollWidth).toBeLessThanOrEqual(alert.clientWidth);
    }
  });

  it.each(["loading", "info", "success", "warning", "error"] as const)(
    "clips a wide, straight %s accent to the rounded surface at the reading start",
    async (tone) => {
      await page.viewport(320, 800);
      const { getByRole, rerender } = render(Alert, { tone, title: "Account information is temporarily unavailable" });
      const alert = getByRole(tone === "error" ? "alert" : "status");

      for (const dir of ["ltr", "rtl"] as const) {
        await rerender({ dir });
        const style = getComputedStyle(alert);
        expect(style.borderInlineStartWidth).toBe("0px");
        expect(style.borderInlineEndWidth).toBe("0px");
        expect(style.borderTopWidth).toBe("0px");
        expect(style.borderBottomWidth).toBe("0px");
        expect(parseFloat(style.borderTopLeftRadius)).toBeGreaterThan(0);
        expect(style.backgroundImage).toMatch(
          new RegExp(`^linear-gradient\\(to ${dir === "ltr" ? "right" : "left"}, .+ 3px, .+ 3px\\)$`)
        );
        expect(style.backgroundClip).toBe("border-box");
        expect(alert.scrollWidth).toBeLessThanOrEqual(alert.clientWidth);
      }
    }
  );
});
