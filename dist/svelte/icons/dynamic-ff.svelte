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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-ff ${className}` : "bandbliss-icon bandbliss-icon-dynamic-ff"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M7.3 3.15C8.15.95 6.25 0 5.05 1.65 3.4 3.9 3.75 12.7 2.25 15.55 1.6 16.8.6 16.9.1 16.05M1.65 7.45H7.1" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" transform="translate(3.5500000000000007 3.5) scale(1)" />
  <path d="M7.3 3.15C8.15.95 6.25 0 5.05 1.65 3.4 3.9 3.75 12.7 2.25 15.55 1.6 16.8.6 16.9.1 16.05M1.65 7.45H7.1" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" transform="translate(12.75 3.5) scale(1)" />
</svg>
