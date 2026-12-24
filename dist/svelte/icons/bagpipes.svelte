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
  class={className ? `bandbliss-icon bandbliss-icon-bagpipes ${className}` : "bandbliss-icon bandbliss-icon-bagpipes"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M6.95 12.35 4.85 3.15m5.05 8.75L10.2 4m2.45 8.5L15.1 6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M5.85 7.7q2.2 2.05 4.2.3 1.65 2.05 3.85 1.15" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M13.05 13.65 19.9 9.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M2.55 16.6c0-3.35 2.5-5.85 6.15-5.85 2.65 0 4.3.75 5.95 2.25l2.7 2.2-.85 1.75 4.7 3.15-1.55 1.9-5.15-4.4c-1.2 1.85-3.35 2.95-6.15 2.95-3.45 0-5.8-1.25-5.8-3.95ZM5.35 15q1.22 2 4.2 1.9l.1 1.6q-4.1.15-5.6-2.65Z" />
  <path d="M3.2 2.55 6 2l.1 2.65-1.85.45ZM8.9 3.05h2.75l-.6 2.6H9.4ZM14.15 4.55l2.55.9-1.3 2.15-1.65-.6Z" />
</svg>
