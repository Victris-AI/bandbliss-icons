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
  class={className ? `bandbliss-icon bandbliss-icon-pan-flute ${className}` : "bandbliss-icon bandbliss-icon-pan-flute"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4 4.45h1.45a0.9 0.9 0 0 1 0.9 0.9v14.8a0.9 0.9 0 0 1 -0.9 0.9h-1.45a0.9 0.9 0 0 1 -0.9 -0.9v-14.8a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M8.85 4.05h1.45a0.9 0.9 0 0 1 0.9 0.9v12.05a0.9 0.9 0 0 1 -0.9 0.9h-1.45a0.9 0.9 0 0 1 -0.9 -0.9v-12.05a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M13.7 3.8h1.45a0.9 0.9 0 0 1 0.9 0.9v9.35a0.9 0.9 0 0 1 -0.9 0.9h-1.45a0.9 0.9 0 0 1 -0.9 -0.9v-9.35a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M18.55 3.7h1.45a0.9 0.9 0 0 1 0.9 0.9v6.75a0.9 0.9 0 0 1 -0.9 0.9h-1.45a0.9 0.9 0 0 1 -0.9 -0.9v-6.75a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M2.25 8.15q9.75.8 19.5-.35v2.55q-9.75 1.15-19.5.35Z" />
</svg>
