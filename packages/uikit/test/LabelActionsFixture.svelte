<script lang="ts">
  import { Button, type ComponentSize, Field, Input, Link } from "../src/lib";

  let { action, controlSize }: { action: "none" | "link" | "button"; controlSize?: ComponentSize } = $props();
</script>

{#snippet actions()}
  {#if action === "link"}
    <Link href="#reset">Forgot password?</Link>
  {:else}
    <Button href="#reset" variant="text" tone="brand" size="sm">Forgot password?</Button>
  {/if}
{/snippet}

<Field
  label="Password"
  hint="At least 12 characters."
  error="Too short."
  labelActions={action === "none" ? undefined : actions}
>
  {#snippet children(control)}<Input {...control} {controlSize} />{/snippet}
</Field>
