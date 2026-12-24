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
  class={className ? `bandbliss-icon bandbliss-icon-bassoon ${className}` : "bandbliss-icon bandbliss-icon-bassoon"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M11.5 -1.7h3.8a0.7 0.7 0 0 1 0.7 0.7v0.9a0.7 0.7 0 0 1 -0.7 0.7h-3.8a0.7 0.7 0 0 1 -0.7 -0.7v-0.9a0.7 0.7 0 0 1 0.7 -0.7Z" transform="translate(1.65 1.7) scale(.843) rotate(34 12 12)" />
  <path d="M11.8.2H15l.4 4.5h-4Z" transform="translate(1.65 1.7) scale(.843) rotate(34 12 12)" />
  <path fill-rule="evenodd" d="M11.4 5.8h4v18q0 1-1 1H9.5q-1 0-1.1-1l-.6-9.3V10q0-.7.7-.7h1.7q.7 0 .7.7v4.5h.5ZM10.6 17.8a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0ZM10.6 21.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z" transform="translate(1.65 1.7) scale(.843) rotate(34 12 12)" />
  <path d="M9.4 10V8c0-3.7-3.7-3.9-4.7-1.3-.6 1.6-1.3 2.6-2.6 3.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.65 1.7) scale(.843) rotate(34 12 12)" />
  <path d="M2.7 8.5-.1 9.7l.9 2.5 2.5-1.2Z" transform="translate(1.65 1.7) scale(.843) rotate(34 12 12)" />
</svg>
