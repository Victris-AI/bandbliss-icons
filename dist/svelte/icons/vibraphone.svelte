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
  class={className ? `bandbliss-icon bandbliss-icon-vibraphone ${className}` : "bandbliss-icon bandbliss-icon-vibraphone"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.25 5.4q0-1 1-1H6.5v2.3H8V4.4h3.25v2.3h1.5V4.4H16v2.3h1.5V4.4h3.25q1 0 1 1v2.45q0 .9-1 .9H3.25q-1 0-1-.9Z" />
  <path d="M6.75 8h0.2a0.9 0.9 0 0 1 0.9 0.9v5.8a0.9 0.9 0 0 1 -0.9 0.9h-0.2a0.9 0.9 0 0 1 -0.9 -0.9v-5.8a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M10.2 8h0.2a0.9 0.9 0 0 1 0.9 0.9v4.45a0.9 0.9 0 0 1 -0.9 0.9h-0.2a0.9 0.9 0 0 1 -0.9 -0.9v-4.45a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M13.65 8h0.2a0.9 0.9 0 0 1 0.9 0.9v3.1a0.9 0.9 0 0 1 -0.9 0.9h-0.2a0.9 0.9 0 0 1 -0.9 -0.9v-3.1a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M17.1 8h0.2a0.9 0.9 0 0 1 0.9 0.9v1.75a0.9 0.9 0 0 1 -0.9 0.9h-0.2a0.9 0.9 0 0 1 -0.9 -0.9v-1.75a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M3.55 8.3 3 20M20.45 8.3 21 20M3.4 18h17.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M10.7 16.25h2.6a0.95 0.95 0 0 1 0.95 0.95v2.35a0.95 0.95 0 0 1 -0.95 0.95h-2.6a0.95 0.95 0 0 1 -0.95 -0.95v-2.35a0.95 0.95 0 0 1 0.95 -0.95Z" />
</svg>
