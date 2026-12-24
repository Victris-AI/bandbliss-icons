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
  class={className ? `bandbliss-icon bandbliss-icon-french-horn ${className}` : "bandbliss-icon bandbliss-icon-french-horn"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M18 6.8 13.5 3.45m.65-.65-1.3 1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M14.6 5a6.8 6.8 0 0 1 0 13.6h-2.55Q7.25 18.6 5 21.35c-1.5 1.8-2.8-.25-2.8-5.15s1.3-6.95 2.8-5.15c1.1 1.47 2.05 2.7 3.7 3.4A6.8 6.8 0 0 1 14.6 5ZM9.85 11.8a4.75 4.75 0 1 0 9.5 0a4.75 4.75 0 1 0 -9.5 0ZM3.55 16.2a0.8 3.15 0 1 0 1.6 0a0.8 3.15 0 1 0 -1.6 0Z" />
  <path d="M17.25 6.35Q19.8 13.2 15.5 17.2M13.1 8.95h4.7M11.95 11.85h5.85M12.9 14.75h4.1" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" />
</svg>
