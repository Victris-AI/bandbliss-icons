import { forwardRef, createElement, useId } from "react";

export function createBandBlissIcon(displayName, iconId, nodes) {
  const Component = /*#__PURE__*/ forwardRef(function BandBlissIcon(
    { size = 24, color = "currentColor", title, className = "", style, ...props }, ref
  ) {
    const uid = useId().replace(/:/g, "");
    const titleId = title ? "bb-title-" + iconId + "-" + uid : undefined;
    const labeled = Boolean(props["aria-label"] || props["aria-labelledby"]);
    const children = nodes.map(([tag, attrs], key) => createElement(tag, { key, ...attrs }));
    if (title) children.unshift(createElement("title", { key: "title", id: titleId }, title));
    return createElement("svg", {
      ref,
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      focusable: "false",
      style: color === "currentColor" ? style : { color, ...style },
      className: "bandbliss-icon bandbliss-icon-" + iconId + (className ? " " + className : ""),
      role: title || labeled ? "img" : undefined,
      "aria-labelledby": labeled ? undefined : titleId,
      "aria-hidden": title || labeled ? undefined : true,
      ...props,
    }, ...children);
  });
  Component.displayName = displayName;
  return Component;
}
