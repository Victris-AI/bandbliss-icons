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
  class={className ? `bandbliss-icon bandbliss-icon-jazz-guitar ${className}` : "bandbliss-icon bandbliss-icon-jazz-guitar"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M10.85 4.55 10.2 1.6q-.1-.8.75-.9h2.1q.85.1.75.9l-.65 2.95v6.05c2.55-2.7 5.2-.55 3.8 2.6-.6 1.3-.64 1.85.12 2.85 2.5 3.25.12 6.45-5.07 6.45s-7.57-3.2-5.07-6.45c.76-1 .72-1.55.12-2.85-1.4-3.15 1.25-5.3 3.8-2.6ZM9.95 13.45c-.84.9-.09 1.74-.63 2.32a.75.75 0 0 0 1.11 1.01c.85-.95.18-1.77.63-2.32a.75.75 0 0 0-1.11-1.01ZM14.05 13.45c.84.9.09 1.74.63 2.32a.75.75 0 0 1-1.11 1.01c-.85-.95-.18-1.77-.63-2.32a.75.75 0 0 1 1.11-1.01ZM10.3 18.35h3.4l-.65 2.5h-2.1Z" transform="rotate(45 12 12)" />
</svg>
