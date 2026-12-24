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
  class={className ? `bandbliss-icon bandbliss-icon-hi-hat ${className}` : "bandbliss-icon bandbliss-icon-hi-hat"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path d="M11.5 3v17.9m0-5.2-4.3 5.2m4.3-5.2 4.35 5.2" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M3.8 7.75c2.6-1.75 4.45-1.65 5.65-2.65q.75-.75 2.05-.75t2.05.75c1.25 1 3.2.9 5.85 2.65q.65.6-.2 1H4q-.85-.4-.2-1ZM4.2 10.35h14.9c-.85 1.55-4.1 2.35-7.55 2.35s-6.4-.8-7.35-2.35Z" />
  <path d="M12.1 18.25 17.6 16.95" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
</svg>
