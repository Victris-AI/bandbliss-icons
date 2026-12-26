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
  class={className ? `bandbliss-icon bandbliss-icon-cajon ${className}` : "bandbliss-icon bandbliss-icon-cajon"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.3 2h10.6q.9 0 .3.7l-2.3 2.1q-.4.4-1 .4H5.4q-.9 0-.3-.7l2.3-2.1q.4-.4.9-.4Z" />
  <path fill-rule="evenodd" d="M5.2 6.6h9.2a0.7 0.7 0 0 1 0.7 0.7v14a0.7 0.7 0 0 1 -0.7 0.7h-9.2a0.7 0.7 0 0 1 -0.7 -0.7v-14a0.7 0.7 0 0 1 0.7 -0.7ZM7.1 14.3a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z" />
  <path d="M16.6 7.3q0-.5.35-.85l1.9-1.8q.65-.65.65.25v13.3q0 .5-.35.85l-1.9 1.8q-.65.65-.65-.25Z" />
</svg>
