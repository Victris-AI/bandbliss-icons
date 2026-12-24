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
  class={className ? `bandbliss-icon bandbliss-icon-tambourine ${className}` : "bandbliss-icon bandbliss-icon-tambourine"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M2.4 10.25c0-3.3 4.25-6.05 9.6-6.05s9.6 2.75 9.6 6.05v3.25c0 3.45-4.3 6.25-9.6 6.25s-9.6-2.8-9.6-6.25ZM4.85 9.95a7.15 3.55 0 1 0 14.3 0a7.15 3.55 0 1 0 -14.3 0ZM4.1 12.9q1.35 1.1 3.05 1.65l-.4 1.55q-1.85-.55-3.1-1.8ZM10.9 15.65h2.2a0.8 0.8 0 0 1 0 1.6h-2.2a0.8 0.8 0 0 1 0 -1.6ZM16.85 14.55q1.7-.55 3.05-1.65l.45 1.4q-1.25 1.25-3.1 1.8Z" transform="rotate(-18 12 12)" />
</svg>
