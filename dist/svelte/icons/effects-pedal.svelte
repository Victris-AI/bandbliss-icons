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
  class={className ? `bandbliss-icon bandbliss-icon-effects-pedal ${className}` : "bandbliss-icon bandbliss-icon-effects-pedal"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3.55 5h1.15a0.55 0.55 0 0 1 0.55 0.55v3.9a0.55 0.55 0 0 1 -0.55 0.55h-1.15a0.55 0.55 0 0 1 -0.55 -0.55v-3.9a0.55 0.55 0 0 1 0.55 -0.55Z" />
  <path d="M7.3 5h1.15a0.55 0.55 0 0 1 0.55 0.55v3.9a0.55 0.55 0 0 1 -0.55 0.55h-1.15a0.55 0.55 0 0 1 -0.55 -0.55v-3.9a0.55 0.55 0 0 1 0.55 -0.55Z" />
  <path fill-rule="evenodd" d="M2 9.75Q2 8.5 3.25 8.5h7.25V6.8q0-1.1 1.05-.75l9.6 3.2q.85.28.85 1.2v2q0 1-.95.68l-9.45-3.15a.9.9 0 0 0-.57 1.71l9.47 3.16q.75.25.75 1.05v1.85Q21.25 19 20 19H3.25Q2 19 2 17.75ZM5.25 13.75a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0 -4.5 0Z" />
</svg>
