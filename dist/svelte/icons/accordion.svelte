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
  class={className ? `bandbliss-icon bandbliss-icon-accordion ${className}` : "bandbliss-icon bandbliss-icon-accordion"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M7.4 5.25Q12 3.9 17.75 5.25L17.5 6.8 14.5 17.6 13.15 18.15 11.75 17.65 10.35 18 9.5 17.45 7.55 6.9ZM9.05 6.55 10.55 6.3 12.08 15.8 10.84 15.66ZM12.1 6.18 13.75 6.2 13.4 15.85 12.17 15.8Z" />
  <path fill-rule="evenodd" d="M4.45 4.5h3.4a1.2 1.2 0 0 1 1.2 1.2v11.6a1.2 1.2 0 0 1 -1.2 1.2h-3.4a1.2 1.2 0 0 1 -1.2 -1.2v-11.6a1.2 1.2 0 0 1 1.2 -1.2ZM4.5 5.9h3.3v1.55H6v1.4h1.8v1.3H6v1.4h1.8v2.15H6v1.4h1.8v2.05H4.5Z" transform="rotate(-16 12 12)" />
  <path fill-rule="evenodd" d="M16.85 4.55h3.35a1.2 1.2 0 0 1 1.2 1.2v11.55a1.2 1.2 0 0 1 -1.2 1.2h-3.35a1.2 1.2 0 0 1 -1.2 -1.2v-11.55a1.2 1.2 0 0 1 1.2 -1.2ZM17.6 6h1.85a0.6 0.6 0 0 1 0.6 0.6v9.85a0.6 0.6 0 0 1 -0.6 0.6h-1.85a0.6 0.6 0 0 1 -0.6 -0.6v-9.85a0.6 0.6 0 0 1 0.6 -0.6ZM17.52 8.15a0.88 0.88 0 1 0 1.76 0a0.88 0.88 0 1 0 -1.76 0ZM17.87 11.55a0.88 0.88 0 1 0 1.76 0a0.88 0.88 0 1 0 -1.76 0ZM17.52 14.9a0.88 0.88 0 1 0 1.76 0a0.88 0.88 0 1 0 -1.76 0Z" transform="rotate(17 12 12)" />
</svg>
