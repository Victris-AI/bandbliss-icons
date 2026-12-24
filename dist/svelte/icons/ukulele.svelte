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
  class={className ? `bandbliss-icon bandbliss-icon-ukulele ${className}` : "bandbliss-icon bandbliss-icon-ukulele"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.95 2.8h6.1M9.2 5.55h5.6" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path fill-rule="evenodd" d="M10.85 6.4 10.3 2.15q-.08-.9.8-.9h1.8q.88 0 .8.9l-.55 4.25v3.85c2.05.22 3.2 1.34 3.2 2.88 0 1-.75 1.5-.95 2.05-.15.45.25.9.85 1.35 1.25.95 1.5 2.4 1.05 3.65-.65 1.55-2.6 1.9-5.3 1.9s-4.65-.35-5.3-1.9c-.45-1.25-.2-2.7 1.05-3.65.6-.45 1-.9.85-1.35-.2-.55-.95-1.05-.95-2.05 0-1.54 1.15-2.66 3.2-2.88ZM10.05 14.45a1.95 1.95 0 1 0 3.9 0a1.95 1.95 0 1 0 -3.9 0ZM10.55 18.15h2.9a0.65 0.65 0 0 1 0.65 0.65v0.25a0.65 0.65 0 0 1 -0.65 0.65h-2.9a0.65 0.65 0 0 1 -0.65 -0.65v-0.25a0.65 0.65 0 0 1 0.65 -0.65Z" transform="rotate(45 12 12)" />
</svg>
