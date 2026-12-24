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
  class={className ? `bandbliss-icon bandbliss-icon-marimba ${className}` : "bandbliss-icon bandbliss-icon-marimba"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3.25 11v9.9M20.75 11v9.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M6.7 10.5h0.25a0.9 0.9 0 0 1 0.9 0.9v7a0.9 0.9 0 0 1 -0.9 0.9h-0.25a0.9 0.9 0 0 1 -0.9 -0.9v-7a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M10.25 10.5h0.25a0.9 0.9 0 0 1 0.9 0.9v4.85a0.9 0.9 0 0 1 -0.9 0.9h-0.25a0.9 0.9 0 0 1 -0.9 -0.9v-4.85a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M13.8 10.5h0.25a0.9 0.9 0 0 1 0.9 0.9v2.7a0.9 0.9 0 0 1 -0.9 0.9h-0.25a0.9 0.9 0 0 1 -0.9 -0.9v-2.7a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M17.35 10.5h0.25a0.9 0.9 0 0 1 0.9 0.9v0.55a0.9 0.9 0 0 1 -0.9 0.9h-0.25a0.9 0.9 0 0 1 -0.9 -0.9v-0.55a0.9 0.9 0 0 1 0.9 -0.9Z" />
  <path d="M5.8 3.15 10.2 6.5M18.2 3.15 13.8 6.5" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M8.75 6.45a1.35 1.35 0 1 0 2.7 0a1.35 1.35 0 1 0 -2.7 0Z" />
  <path d="M12.55 6.45a1.35 1.35 0 1 0 2.7 0a1.35 1.35 0 1 0 -2.7 0Z" />
  <path d="M2.25 8.6q0-1 1-1h3.5v2h1.55v-2h2.9v2h1.55v-2h2.9v2h1.55v-2h3.55q1 0 1 1v1.95q0 1.1-1.1 1.1H3.35q-1.1 0-1.1-1.1Z" />
</svg>
