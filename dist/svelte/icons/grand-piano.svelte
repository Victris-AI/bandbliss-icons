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
  class={className ? `bandbliss-icon bandbliss-icon-grand-piano ${className}` : "bandbliss-icon bandbliss-icon-grand-piano"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M3 19V8a6 6 0 0 1 12 0c0 1.32 1.1 2 3 2.45 1.85.45 3 1.55 3 3.25V19q0 2.5-2.5 2.5h-13Q3 21.5 3 19ZM6 8a3.25 3.25 0 0 1 3.25-3.25.85.85 0 0 1 0 1.7A1.55 1.55 0 0 0 7.7 8 .85.85 0 0 1 6 8ZM5 13.5h1.5v3.35q0 .4.4.4h1.2q.4 0 .4-.4v-3.35h1.5v3.35q0 .4.4.4h1.2q.4 0 .4-.4v-3.35h3.5v3.35q0 .4.4.4h1.2q.4 0 .4-.4v-3.35h1.5q.5 0 .5.5v5.25q0 .5-.5.5H5q-.5 0-.5-.5v-5.25q0-.5.5-.5Z" />
</svg>
