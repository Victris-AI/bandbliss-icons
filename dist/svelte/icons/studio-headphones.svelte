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
  class={className ? `bandbliss-icon bandbliss-icon-studio-headphones ${className}` : "bandbliss-icon bandbliss-icon-studio-headphones"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2 12.5a10 10 0 0 1 20 0v5a4 4 0 0 1-4 4h-.5a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 1.5-1.5h1.9a7.4 7.4 0 0 0-14.8 0h1.9A1.5 1.5 0 0 1 8 14v6a1.5 1.5 0 0 1-1.5 1.5H6a4 4 0 0 1-4-4Z" />
</svg>
