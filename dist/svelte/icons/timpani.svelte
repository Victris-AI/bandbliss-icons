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
  class={className ? `bandbliss-icon bandbliss-icon-timpani ${className}` : "bandbliss-icon bandbliss-icon-timpani"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.2 15.3 6.7 20.85H17.3L15.8 15.3M11.1 2.95 6.4 6.2M18.4 2.95 13.7 6.2" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M4.6 6.2a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0Z" />
  <path d="M11.9 6.2a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0Z" />
  <path d="M3.85 9.1h16.3a1.1 1.1 0 0 1 0 2.2h-16.3a1.1 1.1 0 0 1 0 -2.2Z" />
  <path d="M4 12.4h16c-.25 3.6-3.4 5.8-8 5.8s-7.75-2.2-8-5.8Z" />
</svg>
