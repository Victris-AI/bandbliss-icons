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
  class={className ? `bandbliss-icon bandbliss-icon-dynamic-sfz ${className}` : "bandbliss-icon bandbliss-icon-dynamic-sfz"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M6.6 6.6C3.7 4.05.7 6.9 2.15 8.5c.95 1.1 4.05 1.05 3.7 2.9-.35 1.95-3.55 2.35-5 1.15" fill="none" stroke="currentColor" stroke-width="2.632439024390244" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.75 5.057768924302789) scale(0.8167330677290836)" />
  <path d="M7.3 3.15C8.15.95 6.25 0 5.05 1.65 3.4 3.9 3.75 12.7 2.25 15.55 1.6 16.8.6 16.9.1 16.05M1.65 7.45H7.1" fill="none" stroke="currentColor" stroke-width="2.632439024390244" stroke-linecap="round" stroke-linejoin="round" transform="translate(8.692231075697212 5.057768924302789) scale(0.8167330677290836)" />
  <path d="M1.55 6.05h5.65L.85 13.05h5.75" fill="none" stroke="currentColor" stroke-width="2.632439024390244" stroke-linecap="round" stroke-linejoin="round" transform="translate(16.20617529880478 5.057768924302789) scale(0.8167330677290836)" />
</svg>
