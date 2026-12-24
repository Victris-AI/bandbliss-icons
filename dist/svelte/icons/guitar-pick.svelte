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
  class={className ? `bandbliss-icon bandbliss-icon-guitar-pick ${className}` : "bandbliss-icon bandbliss-icon-guitar-pick"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M12 2.9c5.6 0 8.6 1.8 8.4 5.5-.2 4.3-3.9 9.1-6.9 12.05a2.1 2.1 0 0 1-3 0C7.5 17.5 3.8 12.7 3.6 8.4 3.4 4.7 6.4 2.9 12 2.9ZM7.5 7.15q4.5-1 9 0a.8.8 0 0 1-.35 1.56q-4.15-.9-8.3 0a.8.8 0 0 1-.35-1.56ZM8.55 10.45q3.45-.8 6.9 0a.8.8 0 0 1-.35 1.56q-3.1-.65-6.2 0a.8.8 0 0 1-.35-1.56ZM10.9 14.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z" />
</svg>
