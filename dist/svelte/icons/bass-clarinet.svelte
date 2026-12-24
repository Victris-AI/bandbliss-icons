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
  class={className ? `bandbliss-icon bandbliss-icon-bass-clarinet ${className}` : "bandbliss-icon bandbliss-icon-bass-clarinet"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M12.75 6.5V4.8c0-2.15 2.1-2.5 2.95-.6s1.95 2 3.55-.55M12.75 17.65v3.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M11.5 20.75a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" />
  <path d="M11.15 6h3.2v9.65c0 2.25-1.6 3.65-4 3.65-2 0-3.3-1.05-4.1-2.47q-.45-.8-1.37-1.1c-.85-.26-.94-1.26-.05-1.58l3.58-1.34c.78-.29 1.3.25 1.01 1.07-.32.9-.51 1.28-.51 1.82 0 1.5 2.24 1.5 2.24 0Z" />
  <path d="M13.25 8.1a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
  <path d="M13.25 11.85a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
  <path d="M13.25 15.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
</svg>
