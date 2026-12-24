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
  class={className ? `bandbliss-icon bandbliss-icon-bass-guitar ${className}` : "bandbliss-icon bandbliss-icon-bass-guitar"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M10.9.9q0-.7.7-.7h1.25c.9 0 1.55.62 1.55 1.55v1.4q0 1.55-1.3 2.6v7.65c1.1.05 1.9-.65 2.4-1.62q.42-.76.98-.02c1.13 1.78-.5 3.36-.5 4.63 0 1.18 1.15 2.26 1.1 3.36-.08 2.2-2.5 3-5.48 2.42-3.3-.58-5.08-2-4.96-4.23.15-2.75 2.06-3.25 1.76-5.69-.2-1.66-.49-3.56.5-4.55q.75-.75.86.34c.03 2.4.24 4.34 1.14 5.04ZM9.45 15.05H12v.75h2.55v1.6H12v-.75H9.45ZM10.3 18.9h3.4a0.55 0.55 0 0 1 0.55 0.55v0.4a0.55 0.55 0 0 1 -0.55 0.55h-3.4a0.55 0.55 0 0 1 -0.55 -0.55v-0.4a0.55 0.55 0 0 1 0.55 -0.55Z" transform="rotate(45 12 12)" />
  <path d="M9.95 1.5h1.45M9.95 4.25h1.45" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
</svg>
