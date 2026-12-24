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
  class={className ? `bandbliss-icon bandbliss-icon-concert-harp ${className}` : "bandbliss-icon bandbliss-icon-concert-harp"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M4.5 19.45V3.8c0-1.08.7-1.8 1.8-1.8 3.65 0 5.35 4.55 9.2 4.55 1.85 0 3.25-.9 4.6-.55.8.2 1.05 1 .6 1.8l-7.35 11.65h1.05q1 0 .9 1l-.2.9q-.13.65-.87.65H4q-.7 0-.85-.65l-.2-.9q-.1-1 .9-1ZM7 5c2.6.82 5.2 5.1 11.25 3.3L10 19.45H7Z" />
  <path d="M9.25 5.75v14.1M12.15 7.6v9.45M15.05 7.8v5.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>
