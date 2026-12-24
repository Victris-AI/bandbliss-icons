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
  class={className ? `bandbliss-icon bandbliss-icon-segno ${className}` : "bandbliss-icon bandbliss-icon-segno"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4.5 19.5 19.5 4.5M14.8 5.3C9.8 2.6 5.3 7.5 9.2 10.1l5.6 3.8c3.9 2.6-.6 7.5-5.6 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2.6 11a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" />
  <path d="M18.1 13a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" />
</svg>
