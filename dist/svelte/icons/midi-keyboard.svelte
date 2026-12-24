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
  class={className ? `bandbliss-icon bandbliss-icon-midi-keyboard ${className}` : "bandbliss-icon bandbliss-icon-midi-keyboard"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M3.75 4h16.5a1.75 1.75 0 0 1 1.75 1.75v12.5a1.75 1.75 0 0 1 -1.75 1.75h-16.5a1.75 1.75 0 0 1 -1.75 -1.75v-12.5a1.75 1.75 0 0 1 1.75 -1.75ZM5.05 6.25h0.15a0.8 0.8 0 0 1 0.8 0.8v2.9a0.8 0.8 0 0 1 -0.8 0.8h-0.15a0.8 0.8 0 0 1 -0.8 -0.8v-2.9a0.8 0.8 0 0 1 0.8 -0.8ZM8.05 6.25h0.15a0.8 0.8 0 0 1 0.8 0.8v2.9a0.8 0.8 0 0 1 -0.8 0.8h-0.15a0.8 0.8 0 0 1 -0.8 -0.8v-2.9a0.8 0.8 0 0 1 0.8 -0.8ZM10.9 5.5h1.45a0.4 0.4 0 0 1 0.4 0.4v1.45a0.4 0.4 0 0 1 -0.4 0.4h-1.45a0.4 0.4 0 0 1 -0.4 -0.4v-1.45a0.4 0.4 0 0 1 0.4 -0.4ZM14.65 5.5h1.45a0.4 0.4 0 0 1 0.4 0.4v1.45a0.4 0.4 0 0 1 -0.4 0.4h-1.45a0.4 0.4 0 0 1 -0.4 -0.4v-1.45a0.4 0.4 0 0 1 0.4 -0.4ZM18.4 5.5h1.45a0.4 0.4 0 0 1 0.4 0.4v1.45a0.4 0.4 0 0 1 -0.4 0.4h-1.45a0.4 0.4 0 0 1 -0.4 -0.4v-1.45a0.4 0.4 0 0 1 0.4 -0.4ZM10.9 9.25h1.45a0.4 0.4 0 0 1 0.4 0.4v1.45a0.4 0.4 0 0 1 -0.4 0.4h-1.45a0.4 0.4 0 0 1 -0.4 -0.4v-1.45a0.4 0.4 0 0 1 0.4 -0.4ZM14.65 9.25h1.45a0.4 0.4 0 0 1 0.4 0.4v1.45a0.4 0.4 0 0 1 -0.4 0.4h-1.45a0.4 0.4 0 0 1 -0.4 -0.4v-1.45a0.4 0.4 0 0 1 0.4 -0.4ZM18.4 9.25h1.45a0.4 0.4 0 0 1 0.4 0.4v1.45a0.4 0.4 0 0 1 -0.4 0.4h-1.45a0.4 0.4 0 0 1 -0.4 -0.4v-1.45a0.4 0.4 0 0 1 0.4 -0.4ZM5 13h1.5v2.85q0 .4.4.4h1.2q.4 0 .4-.4v-2.85h1.5v2.85q0 .4.4.4h1.2q.4 0 .4-.4v-2.85h3.5v2.85q0 .4.4.4h1.2q.4 0 .4-.4v-2.85h1.5q.5 0 .5.5v4.5q0 .5-.5.5H5q-.5 0-.5-.5v-4.5q0-.5.5-.5Z" />
</svg>
