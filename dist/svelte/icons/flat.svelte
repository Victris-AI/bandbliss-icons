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
  class={className ? `bandbliss-icon bandbliss-icon-flat ${className}` : "bandbliss-icon bandbliss-icon-flat"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M6.7 3.55a1.25 1.25 0 0 1 2.5 0v7.1c1.65-1.05 3.8-1.35 5.45-.65 2.1.9 2.9 2.85 2.2 4.85-1 2.85-5 5.05-10.15 6.65ZM9.2 13.45v4.6c2.8-1.1 4.85-2.9 4.85-4.2 0-1.65-2.5-2.15-4.85-.4Z" />
</svg>
