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
  class={className ? `bandbliss-icon bandbliss-icon-multimeasure-rest ${className}` : "bandbliss-icon bandbliss-icon-multimeasure-rest"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4 7v10M20 7v10" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M4.35 10.3h15.3a0.35 0.35 0 0 1 0.35 0.35v2.7a0.35 0.35 0 0 1 -0.35 0.35h-15.3a0.35 0.35 0 0 1 -0.35 -0.35v-2.7a0.35 0.35 0 0 1 0.35 -0.35Z" />
</svg>
