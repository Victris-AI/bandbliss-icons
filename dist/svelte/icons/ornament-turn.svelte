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
  class={className ? `bandbliss-icon bandbliss-icon-ornament-turn ${className}` : "bandbliss-icon bandbliss-icon-ornament-turn"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4.4 14.2C1.9 10.6 5.2 7 8.6 9l6.8 6c3.4 2 6.7-1.6 4.2-5.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.4 -4) scale(.8)" />
  <path d="M10 10.2l4 3.6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.4 -4) scale(.8)" />
  <path d="M3.5 14.1a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z" transform="translate(2.4 -4) scale(.8)" />
  <path d="M16.7 9.9a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z" transform="translate(2.4 -4) scale(.8)" />
  <path d="M9.46 13.99V20.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="12" cy="13.4" rx="3.66" ry="2.71" transform="rotate(-20 12 13.4)" />
</svg>
