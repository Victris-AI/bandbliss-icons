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
  class={className ? `bandbliss-icon bandbliss-icon-acoustic-guitar ${className}` : "bandbliss-icon bandbliss-icon-acoustic-guitar"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M10.8 4.95 9.95 1.1Q9.8.3 10.6.35l1.4.25 1.4-.25q.8-.05.65.75l-.85 3.85V9.4c2.37.28 3.8 1.6 3.8 3.25 0 1.35-.9 1.85-.65 2.8.38 1.05 1.5 1.4 1.5 3.1 0 2.35-2.42 3.95-5.85 3.95s-5.85-1.6-5.85-3.95c0-1.7 1.12-2.05 1.5-3.1.25-.95-.65-1.45-.65-2.8 0-1.65 1.43-2.97 3.8-3.25ZM9.7 14a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM10.15 18h3.7a0.65 0.65 0 0 1 0.65 0.65v0.35a0.65 0.65 0 0 1 -0.65 0.65h-3.7a0.65 0.65 0 0 1 -0.65 -0.65v-0.35a0.65 0.65 0 0 1 0.65 -0.65Z" transform="rotate(45 12 12)" />
</svg>
