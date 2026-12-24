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
  class={className ? `bandbliss-icon bandbliss-icon-saxophone ${className}` : "bandbliss-icon bandbliss-icon-saxophone"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M3.32 3.27C3.79 3.64 4.17 4.16 4.72 4.39C5.17 4.57 5.69 4.49 6.15 4.63C6.79 4.82 7.51 5 7.93 5.51C8.37 6.02 8.37 6.78 8.48 7.45C8.7 8.78 8.3 10.14 8.2 11.49C8.07 13.32 7.45 15.18 7.79 16.98C8.01 18.11 8.23 19.34 8.97 20.22C9.82 21.21 11.19 21.93 12.5 21.95C13.82 21.97 15.19 21.25 16.1 20.28C16.9 19.44 17.14 18.2 17.53 17.11C17.79 16.39 17.76 15.54 18.19 14.9C18.6 14.28 19.32 13.95 19.89 13.48L14.11 10.72C14.01 11.65 13.88 12.57 13.81 13.5C13.74 14.36 13.8 15.23 13.67 16.09C13.58 16.64 13.66 17.29 13.3 17.72C13.09 17.96 12.82 18.23 12.5 18.25C12.17 18.27 11.87 18.01 11.63 17.78C11.22 17.4 11.17 16.76 11.01 16.22C10.56 14.71 10.88 13.08 10.8 11.51C10.72 9.99 10.96 8.41 10.52 6.95C10.24 6.01 9.94 5 9.27 4.29C8.63 3.63 7.65 3.41 6.85 2.97C6.39 2.72 5.98 2.35 5.48 2.21C4.9 2.06 4.28 2.22 3.68 2.23A.55.55 0 0 0 3.32 3.27Z" />
  <path d="M19.89 13.48 14.11 10.72" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M6.85 10.3a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z" />
  <path d="M6.65 13.2a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z" />
  <path d="M6.4 16.1a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z" />
</svg>
