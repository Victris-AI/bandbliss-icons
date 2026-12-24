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
  class={className ? `bandbliss-icon bandbliss-icon-turntable ${className}` : "bandbliss-icon bandbliss-icon-turntable"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4.25 4.25h15.5a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1 -2.25 2.25h-15.5a2.25 2.25 0 0 1 -2.25 -2.25v-11a2.25 2.25 0 0 1 2.25 -2.25ZM3.6 12a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0 -10.8 0ZM6.15 12a2.85 2.85 0 1 0 5.7 0a2.85 2.85 0 1 0 -5.7 0ZM8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM17.4 9.25a1.7 1.7 0 1 1 1.8 0V13q0 .45-.32.77l-2.2 2.2a.9.9 0 0 1-1.28-1.28l2-2Z" />
</svg>
