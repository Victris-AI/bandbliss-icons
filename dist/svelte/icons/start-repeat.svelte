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
  class={className ? `bandbliss-icon bandbliss-icon-start-repeat ${className}` : "bandbliss-icon bandbliss-icon-start-repeat"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4.45 3h2.75a0.35 0.35 0 0 1 0.35 0.35v17.3a0.35 0.35 0 0 1 -0.35 0.35h-2.75a0.35 0.35 0 0 1 -0.35 -0.35v-17.3a0.35 0.35 0 0 1 0.35 -0.35Z" />
  <path d="M11.1 3h1.25a0.35 0.35 0 0 1 0.35 0.35v17.3a0.35 0.35 0 0 1 -0.35 0.35h-1.25a0.35 0.35 0 0 1 -0.35 -0.35v-17.3a0.35 0.35 0 0 1 0.35 -0.35Z" />
  <path d="M16.35 9.1a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" />
  <path d="M16.35 14.9a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" />
</svg>
