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
  class={className ? `bandbliss-icon bandbliss-icon-mandolin ${className}` : "bandbliss-icon bandbliss-icon-mandolin"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M9.3 1.35h5.4M9.3 4.05h5.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 12 12)" />
  <path fill-rule="evenodd" d="M10.75 5.6 10.2.5q-.1-.9.8-.9h2q.9 0 .8.9l-.55 5.1v3.2c.3 2.9 4.95 4.1 4.95 8.7 0 3.6-2.7 5.6-6.2 5.6s-6.2-2-6.2-5.6c0-4.6 4.65-5.8 4.95-8.7ZM10 14.5a2 1.5 0 1 0 4 0a2 1.5 0 1 0 -4 0ZM10 18.5h4a0.7 0.7 0 0 1 0.7 0.7v0.15a0.7 0.7 0 0 1 -0.7 0.7h-4a0.7 0.7 0 0 1 -0.7 -0.7v-0.15a0.7 0.7 0 0 1 0.7 -0.7Z" transform="rotate(45 12 12)" />
</svg>
