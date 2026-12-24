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
  class={className ? `bandbliss-icon bandbliss-icon-arpeggio ${className}` : "bandbliss-icon bandbliss-icon-arpeggio"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M5 3c3.2 1.5 3.2 3 0 4.5s-3.2 3 0 4.5 3.2 3 0 4.5-3.2 3 0 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M18.34 18.41V3.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="15.8" cy="19" rx="3.66" ry="2.71" transform="rotate(-20 15.8 19)" />
  <ellipse cx="15.8" cy="11.6" rx="3.66" ry="2.71" transform="rotate(-20 15.8 11.6)" />
</svg>
