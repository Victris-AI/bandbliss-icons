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
  class={className ? `bandbliss-icon bandbliss-icon-tubular-bells ${className}` : "bandbliss-icon bandbliss-icon-tubular-bells"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3 3.8h18M3.75 4v16.25M20.25 4v16.25M3 20.6h18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M6.9 4.3h0.3a0.85 0.85 0 0 1 0.85 0.85v11.5a0.85 0.85 0 0 1 -0.85 0.85h-0.3a0.85 0.85 0 0 1 -0.85 -0.85v-11.5a0.85 0.85 0 0 1 0.85 -0.85Z" />
  <path d="M10.2 4.3h0.3a0.85 0.85 0 0 1 0.85 0.85v9.25a0.85 0.85 0 0 1 -0.85 0.85h-0.3a0.85 0.85 0 0 1 -0.85 -0.85v-9.25a0.85 0.85 0 0 1 0.85 -0.85Z" />
  <path d="M13.5 4.3h0.3a0.85 0.85 0 0 1 0.85 0.85v7a0.85 0.85 0 0 1 -0.85 0.85h-0.3a0.85 0.85 0 0 1 -0.85 -0.85v-7a0.85 0.85 0 0 1 0.85 -0.85Z" />
  <path d="M16.8 4.3h0.3a0.85 0.85 0 0 1 0.85 0.85v4.75a0.85 0.85 0 0 1 -0.85 0.85h-0.3a0.85 0.85 0 0 1 -0.85 -0.85v-4.75a0.85 0.85 0 0 1 0.85 -0.85Z" />
</svg>
