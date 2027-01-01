<!--
@component
Labels a category or status compactly. Use InlineMessage when changes need live announcements.
-->
<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";

  /** Props for a compact categorical label or status. */
  export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    /** Use the neutral default for tags and counts, and `accent` for a structured category. */
    tone?: "neutral" | "brand" | "accent" | "highlight" | "success" | "warning" | "danger";
  }
</script>

<script lang="ts">
  let { tone = "neutral", class: className = "", children, ...rest }: BadgeProps = $props();
</script>

<span class="badge {tone} {className}" {...rest}>{@render children?.()}</span>

<style>
  .badge {
    display: inline-block;
    box-sizing: border-box;
    border: var(--border-width-thin) solid var(--color-border-default);
    border-radius: var(--radius-sm);
    background: var(--badge-fill);
    padding-inline: calc(var(--space-2) - var(--border-width-thin));
    /* off-scale: half a grid step on each side of the text includes the border */
    padding-block: calc(var(--size-1) / 2 - var(--border-width-thin));
    inline-size: fit-content;
    max-inline-size: 100%;
    color: var(--badge-ink);
    font: var(--text-tag);
    letter-spacing: var(--letter-spacing-normal);
    text-transform: none;
    overflow-wrap: break-word;
  }

  .neutral {
    --badge-fill: var(--color-tint-neutral-label);
    --badge-ink: var(--color-ink-neutral-label);
    --badge-shadow: var(--shadow-neutral-label);
  }

  .brand {
    --badge-fill: var(--color-tint-brand-lit);
    --badge-ink: var(--color-ink-brand-lit);
  }

  /* A category matches the chip that selected it. */
  .accent {
    --badge-fill: var(--color-tint-pressure-label);
    --badge-ink: var(--color-ink-pressure-label);
    --badge-shadow: var(--shadow-accent-label);
  }

  .warning,
  .danger {
    --badge-fill: var(--color-tint-pressure-lit);
    --badge-ink: var(--color-ink-pressure-lit);
  }

  .highlight,
  .success {
    --badge-fill: var(--color-tint-signal-lit);
    --badge-ink: var(--color-ink-signal-lit);
  }

  @media (forced-colors: none) {
    .neutral,
    .accent {
      position: relative;
    }

    .neutral::before,
    .accent::before {
      position: absolute;
      mask: var(--mask-label);
      inset: 0;
      box-shadow: var(--badge-shadow);
      border-radius: inherit;
      pointer-events: none;
      content: "";
    }
  }

  @media (forced-colors: active) {
    .badge {
      border-color: CanvasText;
    }
  }
</style>
