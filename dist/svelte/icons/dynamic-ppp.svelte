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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-ppp ${className}` : "bandbliss-icon bandbliss-icon-dynamic-ppp"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M-1.2 6.75-2.55 18.75M-1.45 9C.25 5.25 3.1 6.1 2.55 10.35 2.1 14-.45 15.4-1.95 13.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(4.5 0)" />
  <path d="M-1.2 6.75-2.55 18.75M-1.45 9C.25 5.25 3.1 6.1 2.55 10.35 2.1 14-.45 15.4-1.95 13.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(12 0)" />
  <path d="M-1.2 6.75-2.55 18.75M-1.45 9C.25 5.25 3.1 6.1 2.55 10.35 2.1 14-.45 15.4-1.95 13.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(19.5 0)" />
</svg>
