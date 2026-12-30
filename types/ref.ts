import type { PortRef } from "./yaml.js";

// "nigatako/bandaijima" → { port: "nigatako", pier: "bandaijima" }
export const parsePortRef = (ref: PortRef): { port: string; pier?: string } => {
  const [port = "", pier] = ref.split("/");
  return pier ? { port, pier } : { port };
};
