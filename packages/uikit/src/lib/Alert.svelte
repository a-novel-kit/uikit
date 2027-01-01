<!--
@component
Presents prominent feedback with an optional message and actions.
Errors use an alert live region; other tones use status. Override `role` for static content.
-->
<script lang="ts" module>
  import type { Content } from "./content";
  import type { FeedbackState } from "./types";

  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  /** Props for a prominent status message with optional actions. */
  export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Semantic status conveyed by the alert. */
    tone?: FeedbackState;
    /** Alert heading. Omit it in tight spaces, such as a navigation rail, to show only the message. */
    title?: Content;
    /** Replaces the default status graphic. */
    icon?: Snippet;
    /** Controls rendered after the message. */
    actions?: Snippet;
  }
</script>

<script lang="ts">
  import FeedbackIcon from "./internal/FeedbackIcon.svelte";
  import RenderContent from "./internal/RenderContent.svelte";

  let { tone = "info", title, icon, actions, class: className = "", children, ...rest }: AlertProps = $props();
</script>

<div class="alert {tone} {className}" role={tone === "error" ? "alert" : "status"} data-island {...rest}>
  <FeedbackIcon {tone} size="sm" children={icon} />
  <div class="content">
    {#if title}<strong><RenderContent content={title} /></strong>{/if}
    {#if children}<div class="message">{@render children()}</div>{/if}
    {#if actions}<div class="actions">{@render actions()}</div>{/if}
  </div>
</div>

<style>
  .alert {
    --alert-direction: to right;
    /* A focused error summary widens the leading accent without shifting the text. */
    --alert-accent-width: calc(var(--border-width-base) * 3 + var(--alert-focus-width, 0px));

    display: flex;
    align-items: center;
    gap: var(--space-3);
    border-radius: var(--radius-lg);
    background-image: linear-gradient(
      var(--alert-direction),
      var(--alert-accent) var(--alert-accent-width),
      transparent var(--alert-accent-width)
    );
    background-color: var(--alert-surface);
    padding-inline: var(--space-4);
    padding-block: var(--space-2);
    color: var(--color-text-primary);
    overflow-wrap: anywhere;
  }

  .alert:dir(rtl) {
    --alert-direction: to left;
  }

  .info,
  .loading {
    --alert-surface: var(--color-feedback-info-surface);
    --alert-accent: var(--color-feedback-info-text);
  }

  .highlight {
    --alert-surface: var(--color-feedback-highlight-surface);
    --alert-accent: var(--color-feedback-highlight-text);
  }

  .success {
    --alert-surface: var(--color-feedback-success-surface);
    --alert-accent: var(--color-feedback-success-text);
  }

  .warning {
    --alert-surface: var(--color-feedback-warning-surface);
    --alert-accent: var(--color-feedback-warning-text);
  }

  .error {
    --alert-surface: var(--color-feedback-error-surface);
    --alert-accent: var(--color-feedback-error-text);
  }

  .content {
    display: grid;
    gap: var(--space-1);
    min-inline-size: 0;
  }
  strong {
    font: var(--text-ui-strong);
  }
  .message {
    color: var(--color-text-secondary);
    font: var(--text-ui);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-block-start: var(--space-1);
  }

  @media (forced-colors: active) {
    .alert {
      border-inline-start: var(--alert-accent-width) solid CanvasText;
      padding-inline-start: calc(var(--space-4) - var(--alert-accent-width));
    }
  }
</style>
