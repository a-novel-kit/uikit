/// <reference types="vite/client" />
import { contrast, luminance, painted, resolveColor } from "../../test/style";
import Badge from "./Badge.svelte";

import { createRawSnippet } from "svelte";

import { describe, expect, it, onTestFinished } from "vitest";
import { page } from "vitest/browser";

import "@a-novel-kit/uikit-tokens/tokens.css";

import { render } from "@testing-library/svelte";

describe("Badge reflow", () => {
  it("preserves authored casing and fits its content inside a stretched layout", () => {
    const { container, getByText } = render(Badge, {
      children: createRawSnippet(() => ({ render: () => "<span>Member</span>" })),
    });
    container.style.cssText = "display: grid; text-transform: uppercase; letter-spacing: 0.1em";
    const content = getByText("Member");
    const badge = content.parentElement!;
    const css = getComputedStyle(badge);
    expect(css.textTransform).toBe("none");
    expect(css.letterSpacing).toBe("normal");
    expect(parseFloat(css.fontSize)).toBe(13);
    // One 16px line with 2px on each side including the border.
    expect(badge.getBoundingClientRect().height).toBe(20);
    expect(badge.getBoundingClientRect().width).toBeCloseTo(content.getBoundingClientRect().width + 12);
  });

  it("keeps internal padding when a long role wraps", async () => {
    await page.viewport(320, 800);
    const text = "workspace:collaborative-story-creator";
    const { getByText } = render(Badge, {
      style: "max-inline-size: 12rem",
      children: createRawSnippet(() => ({ render: () => `<span>${text}</span>` })),
    });
    const content = getByText(text);
    const badge = content.parentElement!;
    const css = getComputedStyle(badge);
    expect(parseFloat(css.paddingBlockStart)).toBe(1);
    expect(parseFloat(css.paddingBlockEnd)).toBe(1);
    expect(parseFloat(css.paddingInlineStart)).toBe(5);
    expect(parseFloat(css.paddingInlineEnd)).toBe(5);
    expect(content.getBoundingClientRect().height).toBeGreaterThan(parseFloat(css.lineHeight));
    expect(badge.scrollWidth).toBeLessThanOrEqual(badge.clientWidth);
  });

  it("keeps short status words intact in a narrow table column", () => {
    const table = document.createElement("table");
    table.style.inlineSize = "10rem";
    const row = table.insertRow();
    row.insertCell().textContent = "Production";
    const cell = row.insertCell();
    row.insertCell().textContent = "Yesterday";
    document.body.append(table);
    try {
      const { getByText } = render(Badge, {
        target: cell,
        props: { children: createRawSnippet(() => ({ render: () => "<span>Healthy</span>" })) },
      });
      const content = getByText("Healthy");
      expect(content.getBoundingClientRect().height).toBeLessThanOrEqual(
        parseFloat(getComputedStyle(content).lineHeight)
      );
    } finally {
      table.remove();
    }
  });
});

describe("Badge fill", () => {
  const tones = ["neutral", "brand", "accent", "highlight", "success", "warning", "danger"] as const;

  it.each(tones)("keeps the %s fill opaque and distinct across backdrops", (tone) => {
    const { container, getByText } = render(Badge, {
      tone,
      children: createRawSnippet(() => ({ render: () => "<span>Label</span>" })),
    });
    const badge = getByText("Label").parentElement!;
    const fill = painted(getComputedStyle(badge).backgroundColor);
    const canvas = resolveColor("var(--color-surface-canvas)");
    for (const surface of ["canvas", "island-glass", "island-strong"]) {
      container.style.backgroundColor = `var(--color-surface-${surface})`;
      const background = getComputedStyle(container).backgroundColor;
      expect(painted(canvas, background, getComputedStyle(badge).backgroundColor)).toEqual(fill);
      expect(painted(canvas, background)).not.toEqual(fill);
    }
  });

  // Passive labels have their own colors, independent of hover and feedback states.
  it.each([
    ["neutral", "--color-ink-neutral-label", "--color-tint-neutral-label", 9.5],
    ["brand", "--color-ink-brand-lit", "--color-tint-brand-lit", 4.5],
    ["accent", "--color-ink-pressure-label", "--color-tint-pressure-label", 4.9],
    ["warning", "--color-ink-pressure-lit", "--color-tint-pressure-lit", 4.5],
    ["danger", "--color-ink-pressure-lit", "--color-tint-pressure-lit", 4.5],
    ["highlight", "--color-ink-signal-lit", "--color-tint-signal-lit", 4.5],
    ["success", "--color-ink-signal-lit", "--color-tint-signal-lit", 4.5],
  ] as const)("keeps %s text in %s on %s at or above %s:1", (tone, ink, fill, minimum) => {
    const { getByText } = render(Badge, {
      tone,
      children: createRawSnippet(() => ({ render: () => "<span>Label</span>" })),
    });
    const badge = getByText("Label").parentElement!;
    const css = getComputedStyle(badge);
    const glow = getComputedStyle(badge, "::before");
    expect(css.color).toBe(resolveColor(`var(${ink})`));
    expect(css.backgroundColor).toBe(resolveColor(`var(${fill})`));
    expect(contrast(painted(css.backgroundColor), painted(css.backgroundColor, css.color))).toBeGreaterThanOrEqual(
      minimum
    );
    expect(css.backgroundImage).toBe("none");
    expect(css.borderWidth).toBe("1px");
    expect(css.borderColor).toBe(resolveColor("var(--color-label-border)", badge));
    const fillColor = painted(css.backgroundColor);
    const borderColor = painted(css.backgroundColor, css.borderColor);
    expect(luminance(borderColor)).toBeGreaterThan(luminance(fillColor));
    expect(luminance(borderColor)).toBeLessThan(luminance(painted(css.color)));
    const backlit = tone === "neutral" || tone === "accent";
    expect(glow.boxShadow !== "none").toBe(backlit);
    expect(glow.maskImage !== "none").toBe(backlit);
    if (backlit) {
      expect(glow.maskClip).toBe("no-clip");
      expect(glow.pointerEvents).toBe("none");
    }
    expect(css.textShadow).toBe("none");
  });

  it.each(["primary", "danger"] as const)("shares the lit pair with a %s action under the pointer", (action) => {
    const hue = action === "primary" ? "brand" : "pressure";
    expect(resolveColor(`var(--color-action-${action}-foreground-hover)`)).toBe(
      resolveColor(`var(--color-ink-${hue}-lit)`)
    );
    expect(resolveColor(`var(--color-action-${action}-hover)`)).toBe(resolveColor(`var(--color-tint-${hue}-lit)`));
  });

  // The genre and tag tones glared as solid accents: their fill is a deep shade of the same hue, near the canvas.
  it.each([
    ["accent", "--color-feedback-warning-text"],
    ["brand", "--color-feedback-info-text"],
  ] as const)("fills the %s tone deeper than its accent", (tone, accent) => {
    const { getByText } = render(Badge, {
      tone,
      children: createRawSnippet(() => ({ render: () => "<span>Label</span>" })),
    });
    const fill = painted(getComputedStyle(getByText("Label").parentElement!).backgroundColor);
    const probe = document.body.appendChild(document.createElement("span"));
    onTestFinished(() => probe.remove());
    probe.style.backgroundColor = `var(${accent})`;
    const full = painted(getComputedStyle(probe).backgroundColor);

    expect(luminance(fill)).toBeLessThan(luminance(full) * 0.75);
  });
});
