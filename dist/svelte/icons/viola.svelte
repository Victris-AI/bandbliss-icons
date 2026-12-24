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
  class={className ? `bandbliss-icon bandbliss-icon-viola ${className}` : "bandbliss-icon bandbliss-icon-viola"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M9.75 2.9V8.5M7.3 4.4h4.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M9.75 7.9c3 0 4.65 1.4 4.65 3.25 0 .52.2.95.55 1.15-1.65.9-1.55 2.55.25 3.35.7 1.8.32 3.75-.88 4.8-1 .9-2.75 1.25-4.57 1.25s-3.57-.35-4.57-1.25c-1.2-1.05-1.58-3-.88-4.8 1.8-.8 1.9-2.45.25-3.35.35-.2.55-.63.55-1.15 0-1.85 1.65-3.25 4.65-3.25ZM7.8 11.95c-.84.9-.09 1.74-.63 2.32a.75.75 0 0 0 1.11 1.01c.85-.95.18-1.77.63-2.32a.75.75 0 0 0-1.11-1.01ZM11.7 11.95c.84.9.09 1.74.63 2.32a.75.75 0 0 1-1.11 1.01c-.85-.95-.18-1.77-.63-2.32a.75.75 0 0 1 1.11-1.01ZM8.25 17h3l-.7 2.85h-1.6Z" />
  <path d="M18.9 3.6v16.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M18 18.1h1.4a0.45 0.45 0 0 1 0.45 0.45v1.6a0.45 0.45 0 0 1 -0.45 0.45h-1.4a0.45 0.45 0 0 1 -0.45 -0.45v-1.6a0.45 0.45 0 0 1 0.45 -0.45Z" />
</svg>
