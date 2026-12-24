import { defineComponent, h, useId } from "vue";

export function createBandBlissVueIcon(name, iconId, nodes) {
  return /*#__PURE__*/ defineComponent({
    name,
    props: {
      size: { type: [Number, String], default: 24 },
      color: { type: String, default: "currentColor" },
      title: { type: String, default: undefined },
    },
    setup(props, { attrs }) {
      const titleId = "bb-title-" + iconId + "-" + useId().replace(/:/g, "");
      return () => {
        const labeled = Boolean(attrs["aria-label"] || attrs["aria-labelledby"]);
        const children = nodes.map(([tag, values]) => h(tag, values));
        if (props.title) children.unshift(h("title", { id: titleId }, props.title));
        return h("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: props.size,
          height: props.size,
          viewBox: "0 0 24 24",
          fill: "currentColor",
          focusable: "false",
          style: props.color === "currentColor" ? undefined : { color: props.color },
          class: "bandbliss-icon bandbliss-icon-" + iconId,
          role: props.title || labeled ? "img" : undefined,
          "aria-labelledby": props.title && !labeled ? titleId : undefined,
          "aria-hidden": props.title || labeled ? undefined : "true",
        }, children);
      };
    },
  });
}
