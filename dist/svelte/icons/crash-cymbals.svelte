<script>
  export let size = 24;
  export let color = "currentColor";
  export let title = undefined;
  let className = "";
  export { className as class };

  $: isLabeled = Boolean(title || $$restProps["aria-label"] || $$restProps["aria-labelledby"]);
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="currentColor"
  focusable="false"
  style={color === "currentColor" ? undefined : `color:${color}`}
  class={className ? `bandbliss-icon bandbliss-icon-crash-cymbals ${className}` : "bandbliss-icon bandbliss-icon-crash-cymbals"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M-1.7-2.1v-.8a1.7 1.7 0 0 1 3.4 0v.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(9.9 8.1) rotate(-33)" />
  <path d="M-8.6.8C-6.3 0-4.4-.35-2.8-.5-2.5-2.95 2.5-2.95 2.8-.5 4.4-.35 6.3 0 8.6.8q.7 1.05-.5 1.05H-8.1q-1.2 0-.5-1.05Z" transform="translate(9.9 8.1) rotate(-33)" />
  <path d="M-1.7-2.1v-.8a1.7 1.7 0 0 1 3.4 0v.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(12.7 15.6) rotate(-13) scale(1 -1)" />
  <path d="M-8.6.8C-6.3 0-4.4-.35-2.8-.5-2.5-2.95 2.5-2.95 2.8-.5 4.4-.35 6.3 0 8.6.8q.7 1.05-.5 1.05H-8.1q-1.2 0-.5-1.05Z" transform="translate(12.7 15.6) rotate(-13) scale(1 -1)" />
</svg>
