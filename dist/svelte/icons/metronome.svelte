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
  class={className ? `bandbliss-icon bandbliss-icon-metronome ${className}` : "bandbliss-icon bandbliss-icon-metronome"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M4.4 19.75 8.35 4.2Q8.65 3 9.85 3h2.35q1.15 0 1.45 1.2l.65 3.95-5.12 7.92q-.32.53.33.53h4.75l2.25-3.45 1.9 6.6q.35 1.25-1 1.25H5.4q-1.3 0-1-1.25Z" />
  <path d="M11.35 17.05 20 3.75" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" />
  <rect x="15.6" y="5.45" width="4.45" height="3.3" rx="0.65" transform="rotate(33 17.82 7.1)" />
</svg>
