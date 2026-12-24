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
  class={className ? `bandbliss-icon bandbliss-icon-crash-cymbal ${className}` : "bandbliss-icon bandbliss-icon-crash-cymbal"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M12 3v17.9m0-5.1L6.85 21M12 15.8l5.15 5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2.7 10.5c2.8-1.3 5.3-2.35 6.6-3.95 1.2-1.45 3.85-2.1 5.5-1.16 1.4.78 3.95.91 6.5 1.18.82.08.96 1.13.15 1.55C15.8 10.95 9.5 12.45 3 12.05c-.95-.05-1.15-1.15-.3-1.55Z" />
</svg>
