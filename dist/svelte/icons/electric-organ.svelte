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
  class={className ? `bandbliss-icon bandbliss-icon-electric-organ ${className}` : "bandbliss-icon bandbliss-icon-electric-organ"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4.5 3h15a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-15a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2ZM5.95 4.4h1.6a0.7 0.7 0 0 1 0.7 0.7v0.05a0.7 0.7 0 0 1 -0.7 0.7h-1.6a0.7 0.7 0 0 1 -0.7 -0.7v-0.05a0.7 0.7 0 0 1 0.7 -0.7ZM10.7 4.4h2.6a0.7 0.7 0 0 1 0.7 0.7v0.05a0.7 0.7 0 0 1 -0.7 0.7h-2.6a0.7 0.7 0 0 1 -0.7 -0.7v-0.05a0.7 0.7 0 0 1 0.7 -0.7ZM16.45 4.4h1.6a0.7 0.7 0 0 1 0.7 0.7v0.05a0.7 0.7 0 0 1 -0.7 0.7h-1.6a0.7 0.7 0 0 1 -0.7 -0.7v-0.05a0.7 0.7 0 0 1 0.7 -0.7ZM5 7.25h1.5v1.65q0 .4.4.4h1.2q.4 0 .4-.4v-1.65h1.5v1.65q0 .4.4.4h1.2q.4 0 .4-.4v-1.65h3.5v1.65q0 .4.4.4h1.2q.4 0 .4-.4v-1.65h1.5q.5 0 .5.5v2.75q0 .5-.5.5H5q-.5 0-.5-.5v-2.75q0-.5.5-.5ZM5 12.5h1.5v1.65q0 .4.4.4h1.2q.4 0 .4-.4v-1.65h1.5v1.65q0 .4.4.4h1.2q.4 0 .4-.4v-1.65h3.5v1.65q0 .4.4.4h1.2q.4 0 .4-.4v-1.65h1.5q.5 0 .5.5v2.75q0 .5-.5.5H5q-.5 0-.5-.5v-2.75q0-.5.5-.5Z" />
  <path d="M4.5 17.6v3.25M19.5 17.6v3.25" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M10.3 17.5h3.4a0.65 0.65 0 0 1 0.65 0.65v1.95a0.65 0.65 0 0 1 -0.65 0.65h-3.4a0.65 0.65 0 0 1 -0.65 -0.65v-1.95a0.65 0.65 0 0 1 0.65 -0.65Z" />
</svg>
