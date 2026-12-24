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
  class={className ? `bandbliss-icon bandbliss-icon-cajon ${className}` : "bandbliss-icon bandbliss-icon-cajon"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3.3 5.8h6.9q.25 0 .45.12l1.9 1.13q.25.15-.05.25H5.6q-.25 0-.45-.12L3.25 6.05q-.25-.15.05-.25Z" />
  <path d="M2.25 7.15q0-.45.4-.22l2.15 1.27v12.95l-2.15-1.3q-.4-.24-.4-.7Z" />
  <path fill-rule="evenodd" d="M6.6 8.3h5.35a0.75 0.75 0 0 1 0.75 0.75v11.5a0.75 0.75 0 0 1 -0.75 0.75h-5.35a0.75 0.75 0 0 1 -0.75 -0.75v-11.5a0.75 0.75 0 0 1 0.75 -0.75ZM7.33 14.25a1.95 1.95 0 1 0 3.9 0a1.95 1.95 0 1 0 -3.9 0Z" />
  <path d="M21.5 7.15c.05-1.05-.15-2.05-.6-2.85-.46-.82-1.18-1.25-2.18-1.25-.98 0-1.68.32-2.25.88l-2.62 2.32a.62.62 0 0 0 .82.93l1.3-.95v.92h5.53Z" transform="rotate(16 18.6 6.8)" />
  <path d="M16.5 7.25v3.65M18 7.25v4.4M19.5 7.25v3.75M20.98 6.95v2.65" fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" transform="rotate(16 18.6 6.8)" />
</svg>
