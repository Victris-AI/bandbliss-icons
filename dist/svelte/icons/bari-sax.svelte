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
  class={className ? `bandbliss-icon bandbliss-icon-bari-sax ${className}` : "bandbliss-icon bandbliss-icon-bari-sax"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M10.4 7C10.32 8.49 10.24 9.99 10.15 11.48C10.02 13.57 9.2 15.72 9.71 17.75C9.96 18.72 10.19 19.79 10.87 20.53C11.67 21.39 12.92 21.94 14.1 21.95C15.28 21.96 16.53 21.41 17.36 20.56C18.09 19.82 18.34 18.71 18.67 17.73C19.44 15.47 18.29 12.79 19.21 10.59C19.71 9.41 20.6 8.44 21.29 7.36L14.91 5.64C14.94 7.03 14.96 8.42 14.99 9.81C15.03 12.1 15.57 14.43 15.13 16.67C15.04 17.13 15.15 17.72 14.8 18.04C14.61 18.21 14.35 18.34 14.1 18.35C13.84 18.36 13.57 18.23 13.37 18.07C13.02 17.8 13.02 17.27 12.89 16.85C12.36 15.15 12.91 13.3 12.85 11.52C12.8 10.01 12.68 8.51 12.6 7A1.1 1.1 0 0 0 10.4 7Z" />
  <path d="M21.2 7.35 14.91 5.64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2.6 5.05C3.15 5 3.5 4.45 4.1 4.45c.55 0 .95.2 1.35.6L4.75 7.2C4.6 6.9 4.4 6.75 4.1 6.75c-.6 0-.95-.55-1.5-.6a.55.55 0 0 1 0-1.1Z" />
  <path d="M4 5.6c1.1 0 1.6.6 1.6 1.7v1.5c0 1.9 2.8 1.9 2.8 0V5c0-2.9 3.1-2.9 3.1 0v2.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M8.5 13.2a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
  <path d="M8.15 16.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
</svg>
