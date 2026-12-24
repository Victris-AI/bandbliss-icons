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
  class={className ? `bandbliss-icon bandbliss-icon-dj-mixer ${className}` : "bandbliss-icon bandbliss-icon-dj-mixer"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M6.25 3h11.5a2.25 2.25 0 0 1 2.25 2.25v13.5a2.25 2.25 0 0 1 -2.25 2.25h-11.5a2.25 2.25 0 0 1 -2.25 -2.25v-13.5a2.25 2.25 0 0 1 2.25 -2.25ZM6.85 6a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM14.35 6a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM7.4 9.4a.85.85 0 0 1 1.7 0v.6h1a.6.6 0 0 1 .6.6v1.1a.6.6 0 0 1-.6.6h-1v2a.85.85 0 0 1-1.7 0v-2h-1a.6.6 0 0 1-.6-.6v-1.1a.6.6 0 0 1 .6-.6h1ZM14.9 9.4a.85.85 0 0 1 1.7 0v2h1a.6.6 0 0 1 .6.6v1.1a.6.6 0 0 1-.6.6h-1v.6a.85.85 0 0 1-1.7 0v-.6h-1a.6.6 0 0 1-.6-.6V12a.6.6 0 0 1 .6-.6h1ZM6.5 17h4.15v-.7h2.7v.7h4.15a.85.85 0 0 1 0 1.7h-4.15v.7h-2.7v-.7H6.5a.85.85 0 0 1 0-1.7Z" />
</svg>
