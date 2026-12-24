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
  class={className ? `bandbliss-icon bandbliss-icon-flugelhorn ${className}` : "bandbliss-icon bandbliss-icon-flugelhorn"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M1.45 10.25v2.45m0-1.23h4.7M6.4 11.5c-4.1 0-4.1 7 .4 7h5.4c2.9 0 4.6-1.9 4.9-4.6" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path d="M4.85 10.5h5.65c3.5 0 5.8-1.7 7.65-3.9q1.85-2.1 2.15.8c.35 2.65.35 5.5 0 8.25q-.3 2.5-2.15.45c-1.85-2.05-4.15-3.4-7.65-3.4H4.85Z" transform="rotate(45 12 12)" />
  <path d="M6.8 10.3h6.55a0.7 0.7 0 0 1 0.7 0.7v4.2a0.7 0.7 0 0 1 -0.7 0.7h-6.55a0.7 0.7 0 0 1 -0.7 -0.7v-4.2a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
  <path d="M6.8 7.1h0.35a0.7 0.7 0 0 1 0.7 0.7v2.8a0.7 0.7 0 0 1 -0.7 0.7h-0.35a0.7 0.7 0 0 1 -0.7 -0.7v-2.8a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
  <path d="M9.91 7.1h0.35a0.7 0.7 0 0 1 0.7 0.7v2.8a0.7 0.7 0 0 1 -0.7 0.7h-0.35a0.7 0.7 0 0 1 -0.7 -0.7v-2.8a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
  <path d="M13 7.1h0.35a0.7 0.7 0 0 1 0.7 0.7v2.8a0.7 0.7 0 0 1 -0.7 0.7h-0.35a0.7 0.7 0 0 1 -0.7 -0.7v-2.8a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
</svg>
