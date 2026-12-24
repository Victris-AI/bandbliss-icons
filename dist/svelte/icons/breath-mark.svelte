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
  class={className ? `bandbliss-icon bandbliss-icon-breath-mark ${className}` : "bandbliss-icon bandbliss-icon-breath-mark"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.3 6.5c3.55-1.35 6.05 1.3 5.5 4.9-.42 2.7-2.8 5.3-6.8 6.35 1.7-1.55 2.75-3.5 2.75-5.35-2.05.5-3.8-.55-3.8-2.45 0-1.45.85-2.9 2.35-3.45Z" />
</svg>
