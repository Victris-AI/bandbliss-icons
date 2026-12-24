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
  class={className ? `bandbliss-icon bandbliss-icon-gong ${className}` : "bandbliss-icon bandbliss-icon-gong"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3 3.6h18M4 3.6V20.5M20 3.6V20.5M3 20.5h2.8m12.4 0H21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M8.25 4 9.75 8.75M15.75 4l-1.5 4.75" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M6.35 12.75a5.65 5.65 0 1 0 11.3 0a5.65 5.65 0 1 0 -11.3 0ZM9.25 12.75a2.75 2.75 0 1 0 5.5 0a2.75 2.75 0 1 0 -5.5 0ZM10.85 12.75a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" />
</svg>
