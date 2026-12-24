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
  class={className ? `bandbliss-icon bandbliss-icon-whole-rest ${className}` : "bandbliss-icon bandbliss-icon-whole-rest"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3.5 12h17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M7.2 12h9.6a0.45 0.45 0 0 1 0.45 0.45v4.7a0.45 0.45 0 0 1 -0.45 0.45h-9.6a0.45 0.45 0 0 1 -0.45 -0.45v-4.7a0.45 0.45 0 0 1 0.45 -0.45Z" />
</svg>
