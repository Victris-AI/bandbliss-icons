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
  class={className ? `bandbliss-icon bandbliss-icon-down-bow ${className}` : "bandbliss-icon bandbliss-icon-down-bow"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M7.4 2.1h9.2a0.4 0.4 0 0 1 0.4 0.4v2.4a0.4 0.4 0 0 1 -0.4 0.4h-9.2a0.4 0.4 0 0 1 -0.4 -0.4v-2.4a0.4 0.4 0 0 1 0.4 -0.4Z" />
  <path d="M8 4v4.4m8-4.4v4.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M9.46 14.09V20.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="12" cy="13.5" rx="3.66" ry="2.71" transform="rotate(-20 12 13.5)" />
</svg>
