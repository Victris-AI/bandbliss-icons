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
  class={className ? `bandbliss-icon bandbliss-icon-pedal-release ${className}` : "bandbliss-icon bandbliss-icon-pedal-release"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M9.7 12a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(0 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(45 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(90 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(135 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(180 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(225 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(270 12 12)" />
  <path d="M12 11 10.5 4.35a1.6 1.6 0 1 1 3 0Z" transform="rotate(315 12 12)" />
</svg>
