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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-fff ${className}` : "bandbliss-icon bandbliss-icon-dynamic-fff"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.55 4.65C1.8 3.3 .75 3.95 .55 6.1L-.55 17.9C-.75 20.05-1.8 20.7-2.55 19.35M-2 11.25h4.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(4.5 0)" />
  <path d="M2.55 4.65C1.8 3.3 .75 3.95 .55 6.1L-.55 17.9C-.75 20.05-1.8 20.7-2.55 19.35M-2 11.25h4.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(12 0)" />
  <path d="M2.55 4.65C1.8 3.3 .75 3.95 .55 6.1L-.55 17.9C-.75 20.05-1.8 20.7-2.55 19.35M-2 11.25h4.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(19.5 0)" />
</svg>
