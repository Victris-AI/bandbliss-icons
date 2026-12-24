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
  class={className ? `bandbliss-icon bandbliss-icon-euphonium ${className}` : "bandbliss-icon bandbliss-icon-euphonium"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M15.55 11.55q1.8-2.3 4.45-1.85M20 8.6v2.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-44 12 12)" />
  <path fill-rule="evenodd" d="M17.2 5.7C15.9 7.15 15.85 7.9 16 10.3l.45 5.3c0 3.9-1.9 6.1-4.85 6.1s-4.85-2.2-4.85-6.1v-3.55c0-3.05 1.7-4.75 4.05-4C10.02 6.9 9.05 6.5 7.9 5.7C5.3 3.75 8.7 2.8 12.5 2.8s7.05 1 4.7 2.9ZM9.6 4.75a2.9 0.73 0 1 0 5.8 0a2.9 0.73 0 1 0 -5.8 0ZM11.25 9.65h0.7a2.8 2.8 0 0 1 2.8 2.8v4.5a2.8 2.8 0 0 1 -2.8 2.8h-0.7a2.8 2.8 0 0 1 -2.8 -2.8v-4.5a2.8 2.8 0 0 1 2.8 -2.8Z" transform="rotate(-44 12 12)" />
  <path d="M10.2 12.45v4.65M13 12.45v4.65" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-44 12 12)" />
</svg>
