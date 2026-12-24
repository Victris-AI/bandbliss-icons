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
  class={className ? `bandbliss-icon bandbliss-icon-studio-mic ${className}` : "bandbliss-icon bandbliss-icon-studio-mic"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M12 1.5a4.9 4.9 0 0 1 4.9 4.9c0 2.1-1.2 3.6-2.5 4.45l-.92 10.05a1.5 1.5 0 0 1-2.96 0L9.6 10.85c-1.35-.85-2.5-2.35-2.5-4.45A4.9 4.9 0 0 1 12 1.5ZM9.1 5.85c.35-1.75 1.8-2.9 3.65-2.7l-.15 1.5c-1.05-.05-1.75.55-2 1.55ZM10.75 8h2.5a0.75 0.75 0 0 1 0 1.5h-2.5a0.75 0.75 0 0 1 0 -1.5Z" transform="rotate(45 12 12)" />
</svg>
