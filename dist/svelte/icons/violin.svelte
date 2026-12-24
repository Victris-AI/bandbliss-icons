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
  class={className ? `bandbliss-icon bandbliss-icon-violin ${className}` : "bandbliss-icon bandbliss-icon-violin"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.85 2.1v7.35M8.5 3.95h4.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path fill-rule="evenodd" d="M10.85 8.5c2.48 0 4 1.45 4 3.3q0 .95.6 1.25c-1.25.56-1.22 2.4.3 2.9.68 1.6.4 3.45-.45 4.6-1.05 1.22-2.5 1.5-4.45 1.5s-3.4-.28-4.45-1.5c-.85-1.15-1.13-3-.45-4.6 1.52-.5 1.55-2.34.3-2.9q.6-.3.6-1.25c0-1.85 1.52-3.3 4-3.3ZM8.9 12.85c-.84.9-.09 1.74-.63 2.32a.75.75 0 0 0 1.11 1.01c.85-.95.18-1.77.63-2.32a.75.75 0 0 0-1.11-1.01ZM12.8 12.85c.84.9.09 1.74.63 2.32a.75.75 0 0 1-1.11 1.01c-.85-.95-.18-1.77-.63-2.32a.75.75 0 0 1 1.11-1.01ZM9.4 17.9h2.9l-.7 2.6h-1.5Z" transform="rotate(45 12 12)" />
  <path d="M18.1 5.35v13.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path d="M17.55 16.8h1.15a0.4 0.4 0 0 1 0.4 0.4v1.3a0.4 0.4 0 0 1 -0.4 0.4h-1.15a0.4 0.4 0 0 1 -0.4 -0.4v-1.3a0.4 0.4 0 0 1 0.4 -0.4Z" transform="rotate(45 12 12)" />
</svg>
