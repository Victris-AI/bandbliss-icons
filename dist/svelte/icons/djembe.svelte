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
  class={className ? `bandbliss-icon bandbliss-icon-djembe ${className}` : "bandbliss-icon bandbliss-icon-djembe"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4.6 5.45C4.6 3.4 7.8 2.3 12 2.3s7.4 1.1 7.4 3.15c0 4.05-2.55 6.95-4.65 9.1l2 6q.35 1.2-.95 1.2H8.2q-1.3 0-.95-1.2l2-6C7.15 12.4 4.6 9.5 4.6 5.45ZM6.75 5.45a5.25 1.3 0 1 0 10.5 0a5.25 1.3 0 1 0 -10.5 0ZM7.55 9.6l.87-1.23L12 10.9l3.58-2.53.87 1.23-4 2.87q-.45.31-.9 0ZM10.5 18.6h3a0.65 0.65 0 0 1 0.65 0.65v0.2a0.65 0.65 0 0 1 -0.65 0.65h-3a0.65 0.65 0 0 1 -0.65 -0.65v-0.2a0.65 0.65 0 0 1 0.65 -0.65Z" />
</svg>
