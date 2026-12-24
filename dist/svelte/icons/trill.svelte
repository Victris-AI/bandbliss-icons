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
  class={className ? `bandbliss-icon bandbliss-icon-trill ${className}` : "bandbliss-icon bandbliss-icon-trill"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M7.8 5.1l-2.45 11.8q-.45 2.35 2.1 2.35h.85M3.65 9.8h8m1.9 9.4 1.8-9.35m-.55 2.85q2.1-3.8 5.35-2.75" fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" transform="translate(5.2 .1) scale(.56)" />
  <path d="M9.46 16.39V20.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="12" cy="15.8" rx="3.66" ry="2.71" transform="rotate(-20 12 15.8)" />
</svg>
