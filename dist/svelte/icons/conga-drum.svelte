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
  class={className ? `bandbliss-icon bandbliss-icon-conga-drum ${className}` : "bandbliss-icon bandbliss-icon-conga-drum"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M6.65 5.15C6.65 3.3 9 2.2 12 2.2s5.35 1.1 5.35 2.95c.9 4.25.2 10.55-1.45 15.6q-.35 1-1.45 1h-4.9q-1.1 0-1.45-1C6.45 15.7 5.75 9.4 6.65 5.15ZM8.35 5.2a3.65 1.15 0 1 0 7.3 0a3.65 1.15 0 1 0 -7.3 0ZM8.35 8.15q3.65 1.3 7.3 0l-.35 4.15q-.08.9-.9.8-.76-.06-.68-.9l.14-1.95q-1.86.36-3.72 0l.14 1.95q.08.84-.68.9-.82.1-.9-.8Z" />
</svg>
