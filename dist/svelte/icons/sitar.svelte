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
  class={className ? `bandbliss-icon bandbliss-icon-sitar ${className}` : "bandbliss-icon bandbliss-icon-sitar"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M10.2 1.45h3.6q.65 0 .65.65v10.35c0 1.16.78 1.73 1.82 2.5 1.22.9 1.9 2.22 1.9 3.6 0 2.29-2.49 3.95-6.17 3.95s-6.17-1.66-6.17-3.95c0-1.38.68-2.7 1.9-3.6 1.04-.77 1.82-1.34 1.82-2.5V2.1q0-.65.65-.65ZM10.22 6.98q1.78-.64 3.56 0v1.38q-1.78-.58-3.56 0ZM10.22 9.62q1.78-.64 3.56 0V11q-1.78-.58-3.56 0ZM10.22 12.25q1.78-.64 3.56 0v1.38q-1.78-.58-3.56 0ZM9.8 17.4h4.4a0.8 0.8 0 0 1 0.8 0.8v0.35a0.8 0.8 0 0 1 -0.8 0.8h-4.4a0.8 0.8 0 0 1 -0.8 -0.8v-0.35a0.8 0.8 0 0 1 0.8 -0.8Z" transform="rotate(-37 12 12)" />
  <path d="M7 2.85h3.14m3.68 1.62h2.96M7 5.65h3.14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-37 12 12)" />
</svg>
