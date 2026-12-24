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
  class={className ? `bandbliss-icon bandbliss-icon-condenser-mic ${className}` : "bandbliss-icon bandbliss-icon-condenser-mic"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M8.35 5.9a3.65 3.65 0 0 1 7.3 0v4.6a3.65 3.65 0 0 1 -7.3 0ZM11 5.4h2a0.75 0.75 0 0 1 0.75 0.75v0.05a0.75 0.75 0 0 1 -0.75 0.75h-2a0.75 0.75 0 0 1 -0.75 -0.75v-0.05a0.75 0.75 0 0 1 0.75 -0.75Z" />
  <path d="M4.25 9.75 6.65 14.2Q12 19 17.35 14.2l2.4-4.45M12 16.6v4.3M8.1 21h7.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M6 12.75 8.9 11.25m6.2 0 2.9 1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
</svg>
