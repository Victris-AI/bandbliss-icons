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
  class={className ? `bandbliss-icon bandbliss-icon-sixty-fourth-note ${className}` : "bandbliss-icon bandbliss-icon-sixty-fourth-note"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.26 3.05a1.05 1.05 0 0 1 2.1 0V18L10.26 17.2Z" />
  <path d="M4.1 18.7a4.2 3.05 0 1 0 8.4 0a4.2 3.05 0 1 0 -8.4 0Z" transform="rotate(-22 8.3 18.7)" />
  <path d="M11.4 2.05c1.5 0 2.3 1.25 4.6 1.95 2.65.85 4.1 2.15 4.65 4.75-1.7-1.6-3.45-2.05-5.5-2.65-2.05-.55-3.1-1.6-3.75-2.2ZM11.4 5.8c1.5 0 2.3 1.25 4.6 1.95 2.65.85 4.1 2.15 4.65 4.75-1.7-1.6-3.45-2.05-5.5-2.65-2.05-.55-3.1-1.6-3.75-2.2ZM11.4 9.55c1.5 0 2.3 1.25 4.6 1.95 2.65.85 4.1 2.15 4.65 4.75-1.7-1.6-3.45-2.05-5.5-2.65-2.05-.55-3.1-1.6-3.75-2.2ZM11.4 13.3c1.5 0 2.3 1.25 4.6 1.95 2.65.85 4.1 2.15 4.65 4.75-1.7-1.6-3.45-2.05-5.5-2.65-2.05-.55-3.1-1.6-3.75-2.2Z" />
</svg>
