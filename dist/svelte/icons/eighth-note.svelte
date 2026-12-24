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
  class={className ? `bandbliss-icon bandbliss-icon-eighth-note ${className}` : "bandbliss-icon bandbliss-icon-eighth-note"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.26 3.05a1.05 1.05 0 0 1 2.1 0V18L10.26 17.2Z" />
  <path d="M4.1 18.7a4.2 3.05 0 1 0 8.4 0a4.2 3.05 0 1 0 -8.4 0Z" transform="rotate(-22 8.3 18.7)" />
  <path d="M11.2 2.1q1.2 0 1.6 1.1c.95 2.85 6.45 2.8 6.45 7.2q0 1.55-.9 2.75c.25-3.4-2.4-4.1-4.1-5.05-1.35-.75-2.2-1.6-3.05-2.85Z" />
</svg>
