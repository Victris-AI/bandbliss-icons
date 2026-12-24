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
  class={className ? `bandbliss-icon bandbliss-icon-maracas ${className}` : "bandbliss-icon bandbliss-icon-maracas"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M7.6 10.35 16.5 20.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M16.4 10.35 7.5 20.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <path fill-rule="evenodd" d="M3.9 3.5c2.05-1.55 4.9-.25 6.45 2.25s.92 4.75-.75 5.95c-1.7 1.22-4.4.78-6-1.47S1.9 5 3.9 3.5ZM4.08 7.65 7.9 5.03l.94 1.32-3.82 2.64Z" />
  <path fill-rule="evenodd" d="M20.1 3.5c-2.05-1.55-4.9-.25-6.45 2.25s-.92 4.75.75 5.95c1.7 1.22 4.4.78 6-1.47s1.7-5.23-.3-6.73ZM19.92 7.65 16.1 5.03l-.94 1.32 3.82 2.64Z" />
</svg>
