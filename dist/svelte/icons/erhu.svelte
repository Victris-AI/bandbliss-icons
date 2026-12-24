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
  class={className ? `bandbliss-icon bandbliss-icon-erhu ${className}` : "bandbliss-icon bandbliss-icon-erhu"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.9 19V4.9c0-1.3-.75-1.95-2.1-1.95" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M8.9 6.2h4.7M8.9 9.5h4.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2.7 15.8 11.3 16.7q.7.1.7.8v2.8q0 .7-.7.8L2.7 22q-.7.1-.7-.6v-5q0-.7.7-.6Z" />
  <path d="M14.6 20.9C21.2 18.6 22.6 9.2 19.6 3.1Z" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" />
</svg>
