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
  class={className ? `bandbliss-icon bandbliss-icon-drum-kit ${className}` : "bandbliss-icon bandbliss-icon-drum-kit"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4.5 6.6v12.9m0-1.8-1.7 2.7m1.7-2.7 1.7 2.7M19.5 6.9v12.6m0-1.8-1.7 2.7m1.7-2.7 1.7 2.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M7.95 9.3 10.3 12M16.05 9.3 13.7 12M9.2 18.7 7.7 21M14.8 18.7 16.3 21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2.3 5.85q2.1-2.4 5.2-2.7a.8.8 0 0 1 .55 1.45L3.3 7.2a.85.85 0 0 1-1-1.35ZM16.3 3.65q3 .05 5.35 2.4a.85.85 0 0 1-.9 1.4l-4.8-2.25a.82.82 0 0 1 .35-1.55Z" />
  <path d="M7.35 7.25h2.9a0.85 0.85 0 0 1 0.85 0.85v1.5a0.85 0.85 0 0 1 -0.85 0.85h-2.9a0.85 0.85 0 0 1 -0.85 -0.85v-1.5a0.85 0.85 0 0 1 0.85 -0.85Z" />
  <path d="M13.75 7.25h2.9a0.85 0.85 0 0 1 0.85 0.85v1.5a0.85 0.85 0 0 1 -0.85 0.85h-2.9a0.85 0.85 0 0 1 -0.85 -0.85v-1.5a0.85 0.85 0 0 1 0.85 -0.85Z" />
  <path fill-rule="evenodd" d="M7.15 15.6a4.85 4.85 0 1 0 9.7 0a4.85 4.85 0 1 0 -9.7 0ZM10.5 16.15a2.15 2.15 0 1 0 4.3 0a2.15 2.15 0 1 0 -4.3 0Z" />
</svg>
