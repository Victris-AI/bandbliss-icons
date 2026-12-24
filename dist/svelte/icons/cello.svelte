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
  class={className ? `bandbliss-icon bandbliss-icon-cello ${className}` : "bandbliss-icon bandbliss-icon-cello"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.1 2.95v4.65M7.65 4.2h4.9M10.1 18v3.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M10.1 6.8c2.55 0 4.25 1.15 4.35 3q0 .7.55 1.05c-1.45.8-1.35 2.2.18 2.95.6 1.4.25 2.9-.75 3.8-.91.85-2.38 1.25-4.33 1.25s-3.42-.4-4.33-1.25c-1-.9-1.35-2.4-.75-3.8 1.53-.75 1.63-2.15.18-2.95q.55-.35.55-1.05c.1-1.85 1.8-3 4.35-3ZM8.15 10.3c-.84.9-.09 1.74-.63 2.32a.75.75 0 0 0 1.11 1.01c.85-.95.18-1.77.63-2.32a.75.75 0 0 0-1.11-1.01ZM12.05 10.3c.84.9.09 1.74.63 2.32a.75.75 0 0 1-1.11 1.01c-.85-.95-.18-1.77-.63-2.32a.75.75 0 0 1 1.11-1.01ZM8.7 15.25h2.8l-.65 2.2h-1.5Z" />
  <path d="M18.6 4.65V20.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M17.75 18.15h1.3a0.5 0.5 0 0 1 0.5 0.5v1.85a0.5 0.5 0 0 1 -0.5 0.5h-1.3a0.5 0.5 0 0 1 -0.5 -0.5v-1.85a0.5 0.5 0 0 1 0.5 -0.5Z" />
</svg>
