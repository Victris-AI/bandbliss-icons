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
  class={className ? `bandbliss-icon bandbliss-icon-thirty-second-rest ${className}` : "bandbliss-icon bandbliss-icon-thirty-second-rest"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M19.3 3 10.15 21.15" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M1.95 0a1.95 1.95 0 0 1 1.8 2.7C5.5 2.5 7.05 1.7 8.8.35l-.55 2.3C6.4 4.2 4.4 4.95 2.4 4.55.75 4.25 0 3.1 0 1.95A1.95 1.95 0 0 1 1.95 0Z" transform="translate(10.5 2.9)" />
  <path d="M1.95 0a1.95 1.95 0 0 1 1.8 2.7C5.5 2.5 7.05 1.7 8.8.35l-.55 2.3C6.4 4.2 4.4 4.95 2.4 4.55.75 4.25 0 3.1 0 1.95A1.95 1.95 0 0 1 1.95 0Z" transform="translate(7.35 9.15)" />
  <path d="M1.95 0a1.95 1.95 0 0 1 1.8 2.7C5.5 2.5 7.05 1.7 8.8.35l-.55 2.3C6.4 4.2 4.4 4.95 2.4 4.55.75 4.25 0 3.1 0 1.95A1.95 1.95 0 0 1 1.95 0Z" transform="translate(4.2 15.4)" />
</svg>
