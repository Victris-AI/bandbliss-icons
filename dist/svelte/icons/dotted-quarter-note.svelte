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
  class={className ? `bandbliss-icon bandbliss-icon-dotted-quarter-note ${className}` : "bandbliss-icon bandbliss-icon-dotted-quarter-note"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M11.36 3.05a1.05 1.05 0 0 1 2.1 0V18L11.36 17.2Z" />
  <path d="M5.2 18.7a4.2 3.05 0 1 0 8.4 0a4.2 3.05 0 1 0 -8.4 0Z" transform="rotate(-22 9.4 18.7)" />
  <path d="M15.3 18a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0 -3.5 0Z" />
</svg>
