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
  class={className ? `bandbliss-icon bandbliss-icon-time-signature-12-8 ${className}` : "bandbliss-icon bandbliss-icon-time-signature-12-8"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M1.2 1.8 3.5 0v8.2M1 8.2h5" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" transform="translate(3.8499999999999996 2.1)" />
  <path d="M.5 1.3C1.35-.3 5.25-.65 6.15.95 7.85 3.5 3.05 5 .75 8.2h5.7" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" transform="translate(13.15 2.1)" />
  <path d="M3.55 3.85C-.6 3.5.1 0 3.55 0s4.15 3.5 0 3.85c-4.65.55-4.3 4.35 0 4.35s4.65-3.8 0-4.35Z" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" transform="translate(8.5 13.7)" />
</svg>
