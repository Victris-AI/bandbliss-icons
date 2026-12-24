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
  class={className ? `bandbliss-icon bandbliss-icon-double-barline ${className}` : "bandbliss-icon bandbliss-icon-double-barline"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.35 3h1.45a0.35 0.35 0 0 1 0.35 0.35v17.3a0.35 0.35 0 0 1 -0.35 0.35h-1.45a0.35 0.35 0 0 1 -0.35 -0.35v-17.3a0.35 0.35 0 0 1 0.35 -0.35Z" />
  <path d="M14.2 3h1.45a0.35 0.35 0 0 1 0.35 0.35v17.3a0.35 0.35 0 0 1 -0.35 0.35h-1.45a0.35 0.35 0 0 1 -0.35 -0.35v-17.3a0.35 0.35 0 0 1 0.35 -0.35Z" />
</svg>
