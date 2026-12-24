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
  class={className ? `bandbliss-icon bandbliss-icon-kalimba ${className}` : "bandbliss-icon bandbliss-icon-kalimba"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4 6.7A3.7 3.7 0 0 1 7.7 3h8.6A3.7 3.7 0 0 1 20 6.7v9.6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM5.55 5.7h12.9v4.55a.75.75 0 0 1-1.5 0V7.3h-1.35v4.5a.75.75 0 0 1-1.5 0V7.3h-1.35v6a.75.75 0 0 1-1.5 0v-6H9.9v4.5a.75.75 0 0 1-1.5 0V7.3H7.05v2.95a.75.75 0 0 1-1.5 0ZM9.95 17.25a2.05 2.05 0 1 0 4.1 0a2.05 2.05 0 1 0 -4.1 0Z" />
</svg>
