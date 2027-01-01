<!--
@component
Announces form errors and links each message to its control.
Mount after validation and enable `focusOnMount` when focus should move to the summary.
-->
<script lang="ts" module>
  import type { Content } from "./content";

  import type { HTMLAttributes } from "svelte/elements";

  /** A validation problem linked to its control. */
  export interface ErrorSummaryItem {
    /** Stable identifier for rendering the error. */
    id: string;
    /** Fragment link to the invalid control. */
    href: string;
    /** Human-readable validation message. */
    message: Content;
  }

  /** Props for a focusable summary of form validation errors. */
  export interface ErrorSummaryProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
    /** Summary heading; defaults to the translated "There is a problem". */
    title?: Content;
    /** Guidance shown before the error list. */
    description?: Content;
    /** Validation problems linked to their controls. */
    errors: readonly ErrorSummaryItem[];
    /** Semantic level of the generated heading. */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** Focuses once when enabled; defaults to false. Mount after validation to announce the new errors. */
    focusOnMount?: boolean;
  }
</script>

<script lang="ts">
  import Alert from "./Alert.svelte";
  import RenderContent from "./internal/RenderContent.svelte";
  import { useMessages } from "./internal/i18n";

  import { tick } from "svelte";

  const { t } = useMessages();

  let {
    title = t("errorSummary.title"),
    description,
    errors,
    headingLevel = 2,
    focusOnMount = false,
    class: className = "",
    ...rest
  }: ErrorSummaryProps = $props();

  const summaryId = $props.id();
  const titleId = `${summaryId}-title`;
  let summaryElement: HTMLElement;
  let hasFocused = false;

  $effect(() => {
    if (!focusOnMount || hasFocused) return;
    hasFocused = true;
    void tick().then(() => summaryElement?.focus());
  });
</script>

<section
  bind:this={summaryElement}
  class="error-summary {className}"
  role="alert"
  aria-labelledby={titleId}
  tabindex="-1"
  {...rest}
>
  <Alert tone="error" role="presentation">
    <svelte:element this={`h${headingLevel}`} id={titleId} class="title"
      ><RenderContent content={title} /></svelte:element
    >
    {#if description}<p><RenderContent content={description} /></p>{/if}
    {#if errors.length}
      <ul>
        {#each errors as error (error.id)}
          <li><a href={error.href}><RenderContent content={error.message} /></a></li>
        {/each}
      </ul>
    {/if}
  </Alert>
</section>

<style>
  .error-summary {
    border-radius: var(--radius-lg);
  }

  .error-summary:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-feedback-error-text);
    outline-offset: var(--focus-ring-offset);
  }

  .title,
  p,
  ul {
    margin: 0;
  }

  .title {
    color: var(--color-text-primary);
    font: var(--text-ui-strong);
  }

  p {
    margin-block-start: var(--space-1);
  }

  ul {
    display: grid;
    gap: var(--space-2);
    margin-block-start: var(--space-2);
    padding-inline-start: var(--space-6);
  }

  a {
    color: var(--color-feedback-error-text);
    text-underline-offset: var(--space-1);
  }

  @media (hover: hover) {
    a:hover {
      color: var(--color-action-danger-foreground-hover);
      text-decoration-thickness: var(--border-width-strong);
    }
  }

  a:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus-ring);
    outline-offset: var(--focus-ring-offset);
    border-radius: var(--radius-sm);
  }
</style>
