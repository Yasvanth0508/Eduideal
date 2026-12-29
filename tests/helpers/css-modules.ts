import Module from "node:module";

/* Node cannot read style files. In tests a class name is simply its own key.
   Import this file before any component that has a .module.css file. */
const loader = Module as unknown as {
  _extensions: Record<string, (module: { exports: unknown }) => void>;
};
loader._extensions[".css"] = (module) => {
  module.exports = new Proxy(
    {},
    { get: (_, name) => (name === "__esModule" ? false : String(name)) },
  );
};
