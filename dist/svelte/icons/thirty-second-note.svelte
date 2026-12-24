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
  class={className ? `bandbliss-icon bandbliss-icon-thirty-second-note ${className}` : "bandbliss-icon bandbliss-icon-thirty-second-note"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.26 3.05a1.05 1.05 0 0 1 2.1 0V18L10.26 17.2Z" />
  <path d="M4.1 18.7a4.2 3.05 0 1 0 8.4 0a4.2 3.05 0 1 0 -8.4 0Z" transform="rotate(-22 8.3 18.7)" />
  <path d="M11.65 2.05c1.5 0 1.85 1.65 4.1 2.85 2.65 1.45 3.55 3.05 2.95 5.25-.75-1.85-2.1-2.6-4.05-3.35-1.6-.6-2.55-1.35-3-2.25Z" />
  <path d="M11.65 6.3c1.5 0 1.85 1.65 4.1 2.85 2.65 1.45 3.55 3.05 2.95 5.25-.75-1.85-2.1-2.6-4.05-3.35-1.6-.6-2.55-1.35-3-2.25Z" />
  <path d="M11.65 10.55c1.5 0 1.85 1.65 4.1 2.85 2.65 1.45 3.55 3.05 2.95 5.25-.75-1.85-2.1-2.6-4.05-3.35-1.6-.6-2.55-1.35-3-2.25Z" />
</svg>
