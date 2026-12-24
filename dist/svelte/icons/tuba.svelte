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
  class={className ? `bandbliss-icon bandbliss-icon-tuba ${className}` : "bandbliss-icon bandbliss-icon-tuba"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M5 10.25c.65-.85 1.45-1.05 2.55-.85" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(.24 .44) scale(.98)" />
  <path d="M3.8 10.5a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0Z" transform="translate(.24 .44) scale(.98)" />
  <path d="M11.85 11.85v3.95M14.45 10.9v5.7M17.05 11.85v3.95" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(.24 .44) scale(.98)" />
  <path fill-rule="evenodd" d="M4.21 3.85C6.01 5.44 6.92 7.54 7.15 10.25l.25 5.95c0 3.7 2.7 5.8 6.5 5.8 3.8 0 6.5-2.15 6.5-6.05V10.4c0-3.05-2.05-4.35-4.35-4.35-1.7 0-3.05.75-3.75 2.05C12.43 6.25 13.15 4.91 14.41 3.79A5.75 1.45 0 1 0 4.21 3.85ZM4.9 3.15a4.35 0.72 0 1 0 8.7 0a4.35 0.72 0 1 0 -8.7 0ZM13.4 8.25h2.1a3.5 3.5 0 0 1 3.5 3.5v4.35a3.5 3.5 0 0 1 -3.5 3.5h-2.1a3.5 3.5 0 0 1 -3.5 -3.5v-4.35a3.5 3.5 0 0 1 3.5 -3.5Z" transform="translate(.24 .44) scale(.98)" />
</svg>
