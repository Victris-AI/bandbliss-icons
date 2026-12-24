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
  class={className ? `bandbliss-icon bandbliss-icon-concert-flute ${className}` : "bandbliss-icon bandbliss-icon-concert-flute"}
  role={isLabeled ? ($$restProps.role || "img") : undefined}
  aria-hidden={isLabeled ? undefined : "true"}
  {...$$restProps}
>
  {#if title}<title>{title}</title>{/if}
  <path fill-rule="evenodd" d="M11.05-.98h1.9q.5 0 .5.5v2.3c.75.7 1.1 1.7 1.1 2.8s-.35 2.1-1.1 2.8v1.1h-2.9v-1.1c-.75-.7-1.1-1.7-1.1-2.8s.35-2.1 1.1-2.8v-2.3q0-.5.5-.5ZM11.15 4.62a0.85 1.35 0 1 0 1.7 0a0.85 1.35 0 1 0 -1.7 0Z" transform="rotate(-45 12 12)" />
  <path d="M10.55 8h2.9v16.48q0 .5-.5.5h-1.9q-.5 0-.5-.5Z" transform="rotate(-45 12 12)" />
  <path d="M12.75 11.7a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" transform="rotate(-45 12 12)" />
  <path d="M12.75 15a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" transform="rotate(-45 12 12)" />
  <path d="M12.75 18.3a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" transform="rotate(-45 12 12)" />
  <path d="M12.75 21.6a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" transform="rotate(-45 12 12)" />
</svg>
