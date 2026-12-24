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
  class={className ? `bandbliss-icon bandbliss-icon-harmonic-circle ${className}` : "bandbliss-icon bandbliss-icon-harmonic-circle"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M9.1 4.95a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0ZM10.65 4.95a1.35 1.35 0 1 0 2.7 0a1.35 1.35 0 1 0 -2.7 0Z" />
  <path d="M9.46 13.29V20.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="12" cy="12.7" rx="3.66" ry="2.71" transform="rotate(-20 12 12.7)" />
</svg>
