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
  class={className ? `bandbliss-icon bandbliss-icon-trombone ${className}` : "bandbliss-icon bandbliss-icon-trombone"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.5 7.3H6a4.4 4.4 0 0 0 0 8.8h13.85a1.75 1.75 0 0 0 0-3.5H6.15M6.15 11.1v2.15M9.8 7.3v8.8" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path d="M9.3 6.45h1.05c2.4 0 3.8-.95 5-2.4.6-.72 1.6-.32 1.6.53v4.95c0 .87-1.03 1.2-1.6.53C14.2 8.83 12.6 8.15 10.35 8.15H9.3Z" transform="rotate(45 12 12)" />
</svg>
