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
  class={className ? `bandbliss-icon bandbliss-icon-triplet ${className}` : "bandbliss-icon bandbliss-icon-triplet"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.5 3.9c.5-.7 1.3-1 2.2-1 1.5 0 2.3.65 2.3 1.6s-.9 1.6-2.4 1.6c1.7 0 2.7.65 2.7 1.7s-1.05 1.75-2.65 1.75c-1.1 0-1.9-.3-2.45-1" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M5.85 11.6H21.3q.65 0 .65.65v7.25h-1.7v-5.65H14.4v5.65h-1.7v-5.65H6.9v5.65H5.2v-7.25q0-.65.65-.65Z" />
  <path d="M2 19.8a2.5 1.95 0 1 0 5 0a2.5 1.95 0 1 0 -5 0Z" transform="rotate(-20 4.5 19.8)" />
  <path d="M9.5 19.8a2.5 1.95 0 1 0 5 0a2.5 1.95 0 1 0 -5 0Z" transform="rotate(-20 12 19.8)" />
  <path d="M17.05 19.8a2.5 1.95 0 1 0 5 0a2.5 1.95 0 1 0 -5 0Z" transform="rotate(-20 19.55 19.8)" />
</svg>
