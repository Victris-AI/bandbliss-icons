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
  class={className ? `bandbliss-icon bandbliss-icon-sheet-music ${className}` : "bandbliss-icon bandbliss-icon-sheet-music"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M5.8 2H13v4.7q0 1.15 1.15 1.15H20V20.2q0 1.8-1.8 1.8H5.8Q4 22 4 20.2V3.8Q4 2 5.8 2ZM7.05 4.8h3.65a0.8 0.8 0 0 1 0 1.6h-3.65a0.8 0.8 0 0 1 0 -1.6ZM9 14.35v-3.1q0-.68.7-.8l5.85-1.04q.9-.15.9.75v4.45c0 2.35-4.47 2.9-4.47.7 0-1.3 1.58-2.03 2.82-1.9v-1.86l-4.15.75v3.35c0 2.37-4.6 2.87-4.6.67 0-1.35 1.55-2.07 2.95-1.97ZM7 18.95h10a0.75 0.75 0 0 1 0 1.5h-10a0.75 0.75 0 0 1 0 -1.5Z" />
  <path d="M14.55 2.1 19.8 6.35h-4.65q-.6 0-.6-.6Z" />
</svg>
