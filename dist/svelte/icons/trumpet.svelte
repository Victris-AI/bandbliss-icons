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
  class={className ? `bandbliss-icon bandbliss-icon-trumpet ${className}` : "bandbliss-icon bandbliss-icon-trumpet"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M.95 10.65v2.55m0-1.27H6M6.2 12H5.6c-3.1 0-3.1 5.1 0 5.1h9.2c2.6 0 3-2.2 2.2-4" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path d="M4.9 11h8.6c2.7 0 4.68-1.28 5.75-3.5.42-.9 1.8-.6 1.8.4v8.2c0 1-1.38 1.3-1.8.4C18.15 14.32 16.2 13 13.5 13H4.9Z" transform="rotate(45 12 12)" />
  <path d="M7 10.6h6.55a0.7 0.7 0 0 1 0.7 0.7v6.5a0.7 0.7 0 0 1 -0.7 0.7h-6.55a0.7 0.7 0 0 1 -0.7 -0.7v-6.5a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
  <path d="M7 7.4h0.35a0.7 0.7 0 0 1 0.7 0.7v2.8a0.7 0.7 0 0 1 -0.7 0.7h-0.35a0.7 0.7 0 0 1 -0.7 -0.7v-2.8a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
  <path d="M10.1 7.4h0.35a0.7 0.7 0 0 1 0.7 0.7v2.8a0.7 0.7 0 0 1 -0.7 0.7h-0.35a0.7 0.7 0 0 1 -0.7 -0.7v-2.8a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
  <path d="M13.2 7.4h0.35a0.7 0.7 0 0 1 0.7 0.7v2.8a0.7 0.7 0 0 1 -0.7 0.7h-0.35a0.7 0.7 0 0 1 -0.7 -0.7v-2.8a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
</svg>
