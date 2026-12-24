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
  class={className ? `bandbliss-icon bandbliss-icon-double-bass ${className}` : "bandbliss-icon bandbliss-icon-double-bass"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M12 3v4.8M9.5 4.3h5M12 19v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M12 6.65c1.55.1 4.45 2.45 5.25 4.95-1.6.6-1.7 2.35.35 3.15 1.2 1.85.4 3.7-1.12 4.45-1.12.55-2.93.7-4.48.7s-3.36-.15-4.48-.7C6 18.45 5.2 16.6 6.4 14.75c2.05-.8 1.95-2.55.35-3.15C7.55 9.1 10.45 6.75 12 6.65ZM10.05 10.8c-.84.9-.09 1.74-.63 2.32a.75.75 0 0 0 1.11 1.01c.85-.95.18-1.77.63-2.32a.75.75 0 0 0-1.11-1.01ZM13.95 10.8c.84.9.09 1.74.63 2.32a.75.75 0 0 1-1.11 1.01c-.85-.95-.18-1.77-.63-2.32a.75.75 0 0 1 1.11-1.01ZM10.35 15.95h3.3l-.8 2.5h-1.7Z" />
</svg>
