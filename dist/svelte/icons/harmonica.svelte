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
  class={className ? `bandbliss-icon bandbliss-icon-harmonica ${className}` : "bandbliss-icon bandbliss-icon-harmonica"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M3 10.95 15.5 4.05q.9-.5 1.7.1l4 2.9q.8.6.8 1.5v3.7q0 .8-.7 1.2L8.7 19.95q-.8.4-1.5-.1l-4.5-3.3q-.7-.5-.7-1.3v-2.6q0-1.2 1-1.7ZM3.9 11.75 8.05 14.65 20.05 8.05 20.6 8.95 8 15.9 3.25 12.6ZM9.2 15.5l2-1.1v2.7l-2 1.1ZM12.25 13.82l2-1.1v2.7l-2 1.1ZM15.3 12.14l2-1.1v2.7l-2 1.1ZM18.35 10.46l2-1.1v2.7l-2 1.1Z" />
</svg>
