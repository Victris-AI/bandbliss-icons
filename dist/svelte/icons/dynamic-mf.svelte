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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-mf ${className}` : "bandbliss-icon bandbliss-icon-dynamic-mf"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.2 6.05.6 13.1m.65-2.9c2.45-5.75 5.75-5.9 5.25-2.55l-1.1 5.45m.6-3c2.15-5.1 5.7-5.95 5.25-2.45l-1 5.45" fill="none" stroke="currentColor" stroke-width="2.1919512195121946" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.75 3.66267942583732) scale(0.9808612440191389)" />
  <path d="M7.3 3.15C8.15.95 6.25 0 5.05 1.65 3.4 3.9 3.75 12.7 2.25 15.55 1.6 16.8.6 16.9.1 16.05M1.65 7.45H7.1" fill="none" stroke="currentColor" stroke-width="2.1919512195121946" stroke-linecap="round" stroke-linejoin="round" transform="translate(14.697368421052632 3.66267942583732) scale(0.9808612440191389)" />
</svg>
