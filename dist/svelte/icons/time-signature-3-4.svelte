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
  class={className ? `bandbliss-icon bandbliss-icon-time-signature-3-4 ${className}` : "bandbliss-icon bandbliss-icon-time-signature-3-4"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M.6.8C2.45-.5 6.15-.3 6.15 1.8c0 1.35-1.3 2.1-3 2.1 1.9 0 3.35.65 3.35 2.1 0 2.4-4.05 2.85-6.1 1.35" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" transform="translate(8.5 2.1)" />
  <path d="M5 8.2V0L.35 5.6H7" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" transform="translate(8.5 13.7)" />
</svg>
