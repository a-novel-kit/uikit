/// <reference types="vite/client" />
import Flag from "./Flag.svelte";

import { expect, it } from "vitest";

import "@a-novel-kit/uikit-tokens/tokens.css";

import { render } from "@testing-library/svelte";

it("fits the same 16 px icon column alone and beside a language name", () => {
  for (const label of ["Français", undefined]) {
    const { container, unmount } = render(Flag, { locale: "fr", label });
    const flag = container.querySelector("svg")!.getBoundingClientRect();
    expect(flag.width).toBe(16);
    expect(flag.height).toBe(12);
    unmount();
  }
});
