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
  class={className ? `bandbliss-icon bandbliss-icon-bass-clef ${className}` : "bandbliss-icon bandbliss-icon-bass-clef"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4 9c0-3 2.65-5.1 5.5-5.1 3.55 0 5.6 2.3 5.6 5.4 0 5.15-4.2 8.85-10.7 10.25l-.4-1.15c5.1-2.05 7.5-5.6 7.5-9.25 0-2.15-.9-3.45-2.5-3.45-1.1 0-2 .55-2.4 1.4A2.15 2.15 0 1 1 4 9Z" transform="translate(-2.02 -1.26) scale(1.13)" />
  <path d="M17.7 6.65a1.55 1.55 0 1 0 3.1 0a1.55 1.55 0 1 0 -3.1 0Z" transform="translate(-2.02 -1.26) scale(1.13)" />
  <path d="M17.7 11.8a1.55 1.55 0 1 0 3.1 0a1.55 1.55 0 1 0 -3.1 0Z" transform="translate(-2.02 -1.26) scale(1.13)" />
</svg>
