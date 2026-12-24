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
  class={className ? `bandbliss-icon bandbliss-icon-cowbell ${className}` : "bandbliss-icon bandbliss-icon-cowbell"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M7 7V4.3Q7 3 8.3 3h3.4Q13 3 13 4.3V7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M6.8 6.1h6.4q1 0 1.25 1.1L17 18.9c.2 1.1-.6 2.1-1.75 2.1H4.75c-1.15 0-1.95-1-1.75-2.1L5.55 7.2q.25-1.1 1.25-1.1ZM6.3 16.55h7.4a1.15 1.15 0 0 1 1.15 1.15v0.3a1.15 1.15 0 0 1 -1.15 1.15h-7.4a1.15 1.15 0 0 1 -1.15 -1.15v-0.3a1.15 1.15 0 0 1 1.15 -1.15ZM7.6 9.15a.78.78 0 0 1 1.52.34l-1.05 4.6a.78.78 0 0 1-1.52-.34Z" />
  <path d="M21 5 17.8 10.8" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" />
</svg>
