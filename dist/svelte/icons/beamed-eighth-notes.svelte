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
  class={className ? `bandbliss-icon bandbliss-icon-beamed-eighth-notes ${className}` : "bandbliss-icon bandbliss-icon-beamed-eighth-notes"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.65 17.75V7.75M19.65 14.8V4.7" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M7.6 6.8 20.7 3.25v3.7L7.6 10.5Z" />
  <ellipse cx="6.25" cy="18.2" rx="3.5" ry="2.55" transform="rotate(-21 6.25 18.2)" />
  <ellipse cx="17.25" cy="15.25" rx="3.5" ry="2.55" transform="rotate(-21 17.25 15.25)" />
</svg>
