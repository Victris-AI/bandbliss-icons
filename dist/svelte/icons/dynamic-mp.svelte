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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-mp ${className}` : "bandbliss-icon bandbliss-icon-dynamic-mp"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.2 6.05.6 13.1m.65-2.9c2.45-5.75 5.75-5.9 5.25-2.55l-1.1 5.45m.6-3c2.15-5.1 5.7-5.95 5.25-2.45l-1 5.45" fill="none" stroke="currentColor" stroke-width="2.254878048780488" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.75 3.8953488372093013) scale(0.9534883720930233)" />
  <path d="M2.95 5.7.45 16.5m2.05-8.5C5.7 3.3 9.5 5.8 7.65 10.25c-1.2 2.9-4.15 3.7-6.15 1.8" fill="none" stroke="currentColor" stroke-width="2.254878048780488" stroke-linecap="round" stroke-linejoin="round" transform="translate(14.336046511627906 3.8953488372093013) scale(0.9534883720930233)" />
</svg>
