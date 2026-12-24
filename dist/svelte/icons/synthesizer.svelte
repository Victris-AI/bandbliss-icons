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
  class={className ? `bandbliss-icon bandbliss-icon-synthesizer ${className}` : "bandbliss-icon bandbliss-icon-synthesizer"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2ZM5.2 7h3.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1 -0.7 0.7h-3.6a0.7 0.7 0 0 1 -0.7 -0.7v-1.6a0.7 0.7 0 0 1 0.7 -0.7ZM10.95 8.5a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0ZM14.35 8.5a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0ZM17.75 8.5a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0ZM5 11.5h1.5v2.85q0 .4.4.4h1.2q.4 0 .4-.4v-2.85h1.5v2.85q0 .4.4.4h1.2q.4 0 .4-.4v-2.85h3.5v2.85q0 .4.4.4h1.2q.4 0 .4-.4v-2.85h1.5q.5 0 .5.5v4.5q0 .5-.5.5H5q-.5 0-.5-.5v-4.5q0-.5.5-.5Z" />
</svg>
