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
  class={className ? `bandbliss-icon bandbliss-icon-bongos ${className}` : "bandbliss-icon bandbliss-icon-bongos"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M9.5 10.45h4a0.5 0.5 0 0 1 0.5 0.5v1.65a0.5 0.5 0 0 1 -0.5 0.5h-4a0.5 0.5 0 0 1 -0.5 -0.5v-1.65a0.5 0.5 0 0 1 0.5 -0.5Z" />
  <path fill-rule="evenodd" d="M2.25 8.8c0-1.65 1.9-2.7 4.1-2.7s4.1 1.05 4.1 2.7l-1 7.7c-.2 2.05-6 2.05-6.2 0ZM3.75 8.85a2.6 1.12 0 1 0 5.2 0a2.6 1.12 0 1 0 -5.2 0Z" />
  <path fill-rule="evenodd" d="M12.2 7.9c0-1.8 2.2-2.95 4.75-2.95s4.8 1.15 4.8 2.95l-1 9c-.2 2.5-7.35 2.5-7.55 0ZM13.8 7.95a3.2 1.22 0 1 0 6.4 0a3.2 1.22 0 1 0 -6.4 0Z" />
</svg>
