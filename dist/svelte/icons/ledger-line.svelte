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
  class={className ? `bandbliss-icon bandbliss-icon-ledger-line ${className}` : "bandbliss-icon bandbliss-icon-ledger-line"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M13.96 3.05a1.05 1.05 0 0 1 2.1 0V18L13.96 17.2Z" />
  <path d="M7.8 18.7a4.2 3.05 0 1 0 8.4 0a4.2 3.05 0 1 0 -8.4 0Z" transform="rotate(-22 12 18.7)" />
  <path d="M4 18.7h16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
</svg>
