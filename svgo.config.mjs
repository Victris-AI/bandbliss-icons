// svgo.config.mjs — Modern 24×24 Pure Monotone Solid icon optimization preset
export default {
  multipass: true,
  floatPrecision: 2,
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          removeViewBox: false,
          cleanupIds: false,
          cleanupNumericValues: { floatPrecision: 2 },
        },
      },
    },
    "removeDimensions",
    "sortAttrs",
    {
      name: "addAttributesToSVGElement",
      params: {
        attributes: [{ "aria-hidden": "true" }, { focusable: "false" }],
      },
    },
  ],
};
