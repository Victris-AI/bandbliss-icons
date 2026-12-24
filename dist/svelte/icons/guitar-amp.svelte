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
  class={className ? `bandbliss-icon bandbliss-icon-guitar-amp ${className}` : "bandbliss-icon bandbliss-icon-guitar-amp"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.25 6V4.25Q8.25 3 9.5 3h5q1.25 0 1.25 1.25V6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M5.5 5.75h13a2 2 0 0 1 2 2v11.25a2 2 0 0 1 -2 2h-13a2 2 0 0 1 -2 -2v-11.25a2 2 0 0 1 2 -2ZM6.4 8.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0ZM10.9 8.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0ZM15.4 8.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0ZM7.85 15.25a4.15 4.15 0 1 0 8.3 0a4.15 4.15 0 1 0 -8.3 0ZM10.4 15.25a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z" />
</svg>
