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
  class={className ? `bandbliss-icon bandbliss-icon-tenor-sax ${className}` : "bandbliss-icon bandbliss-icon-tenor-sax"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M2.64 7.05C3.24 7.2 3.84 7.62 4.45 7.5C5.09 7.37 5.54 6.75 5.99 6.28C6.46 5.79 6.67 5.08 7.17 4.63C7.52 4.31 7.89 3.77 8.36 3.85C8.77 3.92 9.03 4.4 9.22 4.78C9.58 5.46 9.22 6.31 9.2 7.08C9.16 8.54 9.07 10.01 8.95 11.47C8.81 13.23 8.09 14.99 8.4 16.72C8.62 17.94 8.93 19.26 9.76 20.18C10.7 21.23 12.19 21.93 13.6 21.95C15.03 21.97 16.56 21.27 17.54 20.23C18.42 19.3 18.69 17.93 19.04 16.7C19.42 15.37 18.98 13.82 19.63 12.59C20.06 11.78 20.83 11.2 21.44 10.5L14.96 8.1C14.9 9.2 14.81 10.3 14.77 11.41C14.72 12.84 14.94 14.28 14.76 15.7C14.69 16.26 14.84 16.96 14.46 17.37C14.24 17.61 13.93 17.83 13.6 17.85C13.25 17.87 12.91 17.64 12.64 17.42C12.22 17.05 12.16 16.41 12 15.88C11.58 14.49 11.91 12.98 11.85 11.53C11.78 9.99 11.8 8.45 11.6 6.92C11.45 5.81 11.63 4.53 10.98 3.62C10.39 2.82 9.44 2.06 8.44 2.05C7.53 2.05 6.71 2.75 6.03 3.37C5.54 3.81 5.37 4.58 4.81 4.92C4.49 5.12 4.1 5.15 3.75 5.3C3.34 5.49 2.96 5.74 2.56 5.95A.55.55 0 0 0 2.64 7.05Z" />
  <path d="M21.2 10.41 14.96 8.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M7.55 9.4a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" />
  <path d="M7.35 12.5a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" />
  <path d="M6.95 15.6a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" />
</svg>
