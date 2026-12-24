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
  class={className ? `bandbliss-icon bandbliss-icon-conductors-baton ${className}` : "bandbliss-icon bandbliss-icon-conductors-baton"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M.3 12c0-1.65 1.25-2.65 2.95-2.65 2.25 0 3.55 1.3 5.15 1.45l.65-.45 1.15.45 14 .4a.8.8 0 0 1 0 1.6l-14 .4-1.15.45-.65-.45c-1.6.15-2.9 1.45-5.15 1.45C1.55 14.65.3 13.65.3 12Z" transform="rotate(-45 12 12)" />
</svg>
