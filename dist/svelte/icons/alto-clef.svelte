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
  class={className ? `bandbliss-icon bandbliss-icon-alto-clef ${className}` : "bandbliss-icon bandbliss-icon-alto-clef"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.9 2.25h2.2a0.4 0.4 0 0 1 0.4 0.4v18.7a0.4 0.4 0 0 1 -0.4 0.4h-2.2a0.4 0.4 0 0 1 -0.4 -0.4v-18.7a0.4 0.4 0 0 1 0.4 -0.4Z" />
  <path d="M7.4 2.25h1.05a0.3 0.3 0 0 1 0.3 0.3v18.9a0.3 0.3 0 0 1 -0.3 0.3h-1.05a0.3 0.3 0 0 1 -0.3 -0.3v-18.9a0.3 0.3 0 0 1 0.3 -0.3Z" />
  <path d="M13.1 5.2C13.5 3.9 14.6 3.3 16 3.3c2.7 0 4.3 1.6 4.3 3.9 0 2.4-1.6 3.9-3.9 3.9-1.2 0-2.1-.3-2.7-1M13.1 18.8c.4 1.3 1.5 1.9 2.9 1.9 2.7 0 4.3-1.6 4.3-3.9 0-2.4-1.6-3.9-3.9-3.9-1.2 0-2.1.3-2.7 1" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M11.7 6a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" />
  <path d="M11.7 18a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" />
  <path d="M9.9 12 13.4 8.7c.3 1.6 1.2 2.4 2.9 2.4v1.8c-1.7 0-2.6.8-2.9 2.4Z" />
</svg>
