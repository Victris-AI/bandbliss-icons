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
  class={className ? `bandbliss-icon bandbliss-icon-banjo ${className}` : "bandbliss-icon bandbliss-icon-banjo"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M15.09 12.76a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M16.85 17a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M15.09 21.24a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M10.85 23a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M6.61 21.24a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M4.85 17a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M6.61 12.76a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path fill-rule="evenodd" d="M6.1 17a5.9 5.9 0 1 0 11.8 0a5.9 5.9 0 1 0 -11.8 0ZM8 17a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M10.2 18.5h3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M10.7 12V4.4l-.8-3.2q-.2-1 .8-1h2.6q1 0 .8 1l-.8 3.2V12Z" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
  <path d="M9.1 1.7h5.8M9 7.7h2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.1 .65) scale(.945) rotate(45 12 12)" />
</svg>
