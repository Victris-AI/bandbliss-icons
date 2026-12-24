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
  class={className ? `bandbliss-icon bandbliss-icon-concert-bass-drum ${className}` : "bandbliss-icon bandbliss-icon-concert-bass-drum"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M8.2 17.2 5.8 21M13.8 17.2l2.4 3.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M8.1 2.9H6.6C4 2.9 2 6 2 10.1s2 7.2 4.6 7.2h1.5A5.3 9 0 0 1 8.1 2.9Z" />
  <path fill-rule="evenodd" d="M6.9 10.1a4.5 8 0 1 0 9 0a4.5 8 0 1 0 -9 0ZM8.8 10.1a2.6 5.9 0 1 0 5.2 0a2.6 5.9 0 1 0 -5.2 0Z" />
  <path d="M19.7 8.6 20.6 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M17.2 8.2a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0Z" />
</svg>
