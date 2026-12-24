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
  class={className ? `bandbliss-icon bandbliss-icon-electric-guitar ${className}` : "bandbliss-icon bandbliss-icon-electric-guitar"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M10.75 4.85 10.1 1q-.1-.68.6-.75l1.65-.1c2.05-.1 2.5 2.37 1.25 3.4l-.35 1.3v6.75c1.25.15 2.05-.85 2.45-2.05q.35-.9 1-.15c1.6 2.12-.52 3.8-.52 5.2 0 1.43 1.61 2.37 1.61 4.1 0 2.47-2.13 3.72-5.37 3.72C8.58 22.42 6 20.63 6 17.8c0-2.28 1.95-3.14 1.95-4.94 0-1.61-1.66-3.81-.28-5.47q.49-.58.95.12c.5 1.84.98 3.63 2.13 3.81ZM10.2 13.5h3.6a0.6 0.6 0 0 1 0.6 0.6v0.45a0.6 0.6 0 0 1 -0.6 0.6h-3.6a0.6 0.6 0 0 1 -0.6 -0.6v-0.45a0.6 0.6 0 0 1 0.6 -0.6ZM9.75 16.95l4.8.68-.25 1.65-4.8-.68Z" transform="rotate(45 12 12)" />
</svg>
