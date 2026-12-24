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
  class={className ? `bandbliss-icon bandbliss-icon-staccato ${className}` : "bandbliss-icon bandbliss-icon-staccato"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M14.54 12.61V3.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="12" cy="13.2" rx="3.66" ry="2.71" transform="rotate(-20 12 13.2)" />
  <path d="M10.05 19.9a1.95 1.95 0 1 0 3.9 0a1.95 1.95 0 1 0 -3.9 0Z" />
</svg>
