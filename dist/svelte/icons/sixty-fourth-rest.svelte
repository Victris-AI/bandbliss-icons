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
  class={className ? `bandbliss-icon bandbliss-icon-sixty-fourth-rest ${className}` : "bandbliss-icon bandbliss-icon-sixty-fourth-rest"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M19.9 2.6 11.1 21.8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M11.7 3.1a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z" />
  <path d="M13.149999999999999 3.1q1.25 2.4 6.4-.4" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M9.6 7.65a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z" />
  <path d="M11.05 7.65q1.25 2.4 6.4-.4" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M7.5 12.2a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z" />
  <path d="M8.95 12.2q1.25 2.4 6.4-.4" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M5.4 16.75a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z" />
  <path d="M6.85 16.75q1.25 2.4 6.4-.4" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
</svg>
