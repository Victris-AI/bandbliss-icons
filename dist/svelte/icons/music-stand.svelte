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
  class={className ? `bandbliss-icon bandbliss-icon-music-stand ${className}` : "bandbliss-icon bandbliss-icon-music-stand"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M3.2 4.7q-.25-1.3 1.15-1.3c2.85 0 5 .15 7.65 1.1 2.65-.95 4.8-1.1 7.65-1.1q1.4 0 1.15 1.3l-1.3 7.65q-.16.9-1.1.9H5.6q-.94 0-1.1-.9ZM11.25 6.6a0.75 0.75 0 0 1 1.5 0v4.5a0.75 0.75 0 0 1 -1.5 0ZM6.65 6.1h2.5a0.75 0.75 0 0 1 0 1.5h-2.5a0.75 0.75 0 0 1 0 -1.5ZM7.15 9.15h2a0.75 0.75 0 0 1 0 1.5h-2a0.75 0.75 0 0 1 0 -1.5ZM14.85 6.1h2.5a0.75 0.75 0 0 1 0 1.5h-2.5a0.75 0.75 0 0 1 0 -1.5ZM14.85 9.15h2a0.75 0.75 0 0 1 0 1.5h-2a0.75 0.75 0 0 1 0 -1.5Z" />
  <path d="M12 13v8m-5.4 0L12 16.8l5.4 4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>
