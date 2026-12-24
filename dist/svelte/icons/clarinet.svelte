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
  class={className ? `bandbliss-icon bandbliss-icon-clarinet ${className}` : "bandbliss-icon bandbliss-icon-clarinet"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M10.39 2.685v-2.8q0-.68.6-.85.66-.2.96.45L13.35 2.785l1.08.4v2.7l-.43.55v9.65c0 2 .75 3.45 2.13 4.8q.8.85-.32 1.2H8.19q-1.12-.35-.32-1.2C9.25 19.535 10 18.085 10 16.085V6.435l-.43-.55v-2.7ZM11.1 9.1a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0ZM11.05 13.9a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0Z" transform="rotate(-45 12 12)" />
</svg>
