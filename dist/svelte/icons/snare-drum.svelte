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
  class={className ? `bandbliss-icon bandbliss-icon-snare-drum ${className}` : "bandbliss-icon bandbliss-icon-snare-drum"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M5.8 3.2 15.3 9.65M18.2 3.2 8.7 9.65" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M3.35 11.5c0-2 3.85-3.45 8.65-3.45s8.65 1.45 8.65 3.45v5.6c0 2-3.85 3.65-8.65 3.65s-8.65-1.65-8.65-3.65ZM5.4 11.45a6.6 1.65 0 1 0 13.2 0a6.6 1.65 0 1 0 -13.2 0ZM7.5 14.75h0.15a0.75 0.75 0 0 1 0.75 0.75v1.75a0.75 0.75 0 0 1 -0.75 0.75h-0.15a0.75 0.75 0 0 1 -0.75 -0.75v-1.75a0.75 0.75 0 0 1 0.75 -0.75ZM11.95 15h0.1a0.8 0.8 0 0 1 0.8 0.8v2.25a0.8 0.8 0 0 1 -0.8 0.8h-0.1a0.8 0.8 0 0 1 -0.8 -0.8v-2.25a0.8 0.8 0 0 1 0.8 -0.8ZM16.35 14.75h0.15a0.75 0.75 0 0 1 0.75 0.75v1.75a0.75 0.75 0 0 1 -0.75 0.75h-0.15a0.75 0.75 0 0 1 -0.75 -0.75v-1.75a0.75 0.75 0 0 1 0.75 -0.75Z" />
</svg>
