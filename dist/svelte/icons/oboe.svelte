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
  class={className ? `bandbliss-icon bandbliss-icon-oboe ${className}` : "bandbliss-icon bandbliss-icon-oboe"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M11.27-1.15q0-.7.73-.7t.73.7l.12 2.35-.18.85v1.4h.95L14.15 19.1c.05 1.15.65 1.95.9 2.95.2.95-.35 1.75-1.4 1.75h-3.3c-1.05 0-1.6-.8-1.4-1.75.25-1 .85-1.8.9-2.95l.53-15.65h.95v-1.4l-.18-.85ZM11.2 10a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0ZM11.1 15.8a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0Z" transform="rotate(-45 12 12)" />
</svg>
