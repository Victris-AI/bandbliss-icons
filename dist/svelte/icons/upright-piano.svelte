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
  class={className ? `bandbliss-icon bandbliss-icon-upright-piano ${className}` : "bandbliss-icon bandbliss-icon-upright-piano"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M3 14V4.6Q3 3 4.6 3h14.8Q21 3 21 4.6V14q1 0 1 1.15t-1 1.15h-1.5V20q0 1-1 1H17v-4.7H7V21H5.5q-1 0-1-1v-3.7H3q-1 0-1-1.15T3 14ZM6.9 5h10.2a0.65 0.65 0 0 1 0.65 0.65v0.95a0.65 0.65 0 0 1 -0.65 0.65h-10.2a0.65 0.65 0 0 1 -0.65 -0.65v-0.95a0.65 0.65 0 0 1 0.65 -0.65ZM5 9h1.5v2.6q0 .4.4.4h1.2q.4 0 .4-.4v-2.6h1.5v2.6q0 .4.4.4h1.2q.4 0 .4-.4v-2.6h3.5v2.6q0 .4.4.4h1.2q.4 0 .4-.4v-2.6h1.5q.5 0 .5.5v4.25q0 .5-.5.5H5q-.5 0-.5-.5v-4.25q0-.5.5-.5Z" />
  <path d="M9 16v3.2M12 16v3.2M15 16v3.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>
