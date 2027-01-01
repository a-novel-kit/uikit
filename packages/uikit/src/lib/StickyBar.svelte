<!--
@component
A bar that stays at one edge of the page while content scrolls under it. The top uses frosted glass and the
bottom uses the solid canvas color.
A shell whose own bars cover the page's edges sets `--shell-sticky-top` and `--shell-sticky-bottom` to their sizes,
and the bar stays clear of them.
-->
<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";

  /** Props for a bar that stays at one edge of the scrolling page. */
  export interface StickyBarProps extends HTMLAttributes<HTMLElement> {
    /** The edge of the scrolling page the bar stays at. */
    edge: "start" | "end";
    /** Spans the page's `--layout-gutter`, so what scrolls under the bar never shows beside it; defaults to false. */
    bleed?: boolean;
    /** Root element of the bar, such as `nav` for a bar of links; defaults to `div`. */
    as?: "div" | "nav";
  }
</script>

<script lang="ts">
  let { edge, bleed = false, as = "div", class: className = "", children, ...rest }: StickyBarProps = $props();
</script>

<svelte:element
  this={as}
  class="sticky-bar {edge} {className}"
  class:bleed
  data-frost={edge === "start" || undefined}
  {...rest}
>
  {@render children?.()}
</svelte:element>

<style>
  .sticky-bar {
    position: sticky;
    z-index: var(--layer-sticky);
  }

  .start {
    -webkit-backdrop-filter: blur(var(--blur-lg));
    backdrop-filter: blur(var(--blur-lg));
    inset-block-start: var(--shell-sticky-top, 0);
    background: transparent;
  }

  /* At fractional zoom a backdrop blur can expose a sharp strip of scrolling content at the bottom edge. */
  .end {
    inset-block-end: var(--shell-sticky-bottom, 0);
    background: var(--color-surface-canvas);
  }

  .bleed {
    margin-inline: calc(-1 * var(--layout-gutter));
    padding-inline: var(--layout-gutter);
  }
</style>
