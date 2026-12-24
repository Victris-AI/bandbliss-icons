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
  class={className ? `bandbliss-icon bandbliss-icon-xylophone ${className}` : "bandbliss-icon bandbliss-icon-xylophone"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3.5 14.5h17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M3.55 8.25h1.4a1.05 1.05 0 0 1 1.05 1.05v10.4a1.05 1.05 0 0 1 -1.05 1.05h-1.4a1.05 1.05 0 0 1 -1.05 -1.05v-10.4a1.05 1.05 0 0 1 1.05 -1.05Z" />
  <path d="M8.8 9.45h1.4a1.05 1.05 0 0 1 1.05 1.05v8a1.05 1.05 0 0 1 -1.05 1.05h-1.4a1.05 1.05 0 0 1 -1.05 -1.05v-8a1.05 1.05 0 0 1 1.05 -1.05Z" />
  <path d="M14.05 10.65h1.4a1.05 1.05 0 0 1 1.05 1.05v5.6a1.05 1.05 0 0 1 -1.05 1.05h-1.4a1.05 1.05 0 0 1 -1.05 -1.05v-5.6a1.05 1.05 0 0 1 1.05 -1.05Z" />
  <path d="M19.3 11.85h1.4a1.05 1.05 0 0 1 1.05 1.05v3.2a1.05 1.05 0 0 1 -1.05 1.05h-1.4a1.05 1.05 0 0 1 -1.05 -1.05v-3.2a1.05 1.05 0 0 1 1.05 -1.05Z" />
  <path d="M10.1 4.75 20.3 8.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M8 4.75a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z" />
</svg>
