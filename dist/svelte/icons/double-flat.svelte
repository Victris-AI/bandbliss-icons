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
  class={className ? `bandbliss-icon bandbliss-icon-double-flat ${className}` : "bandbliss-icon bandbliss-icon-double-flat"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4 3.65a1.05 1.05 0 0 1 2.1 0v6.9c1.6-1.15 3.5-1.3 4.75-.3 2.6 2.15.1 7.55-6.85 10.4ZM6.1 13.05v4.2c2.75-1.45 3.8-3.4 3.15-4.4-.5-.8-1.9-.6-3.15.2Z" />
  <path fill-rule="evenodd" d="M12 3.65a1.05 1.05 0 0 1 2.1 0v6.9c1.6-1.15 3.5-1.3 4.75-.3 2.6 2.15.1 7.55-6.85 10.4ZM14.1 13.05v4.2c2.75-1.45 3.8-3.4 3.15-4.4-.5-.8-1.9-.6-3.15.2Z" />
</svg>
