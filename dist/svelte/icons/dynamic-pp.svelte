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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-pp ${className}` : "bandbliss-icon bandbliss-icon-dynamic-pp"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.95 5.7.45 16.5m2.05-8.5C5.7 3.3 9.5 5.8 7.65 10.25c-1.2 2.9-4.15 3.7-6.15 1.8" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.9499999999999993 3.5) scale(1)" />
  <path d="M2.95 5.7.45 16.5m2.05-8.5C5.7 3.3 9.5 5.8 7.65 10.25c-1.2 2.9-4.15 3.7-6.15 1.8" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" transform="translate(12.75 3.5) scale(1)" />
</svg>
