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
  class={className ? `bandbliss-icon bandbliss-icon-quarter-rest ${className}` : "bandbliss-icon bandbliss-icon-quarter-rest"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.25 2.5 17 8.65l-4.25 4.3 3.95 3.8c-3.1-.65-5.05.45-4.75 2.15.17.95.9 1.8 2.18 2.6-3.9-.45-6.3-2.48-6.03-4.85.18-1.55 1.26-2.5 2.8-2.93L7 9.55l4.05-3.7Z" />
</svg>
