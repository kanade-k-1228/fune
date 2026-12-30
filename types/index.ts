// YAML 入力型 (data/*.yaml 用)

// JSON 出力型 (dist/data/*.json 用)
export type {
  LineJson,
  LinePortJson,
  LinesJson,
  PierJson,
  PortJson,
  PortsJson,
} from "./json.js";
// 港・桟橋の参照
export { parsePortRef } from "./ref.js";
// zod スキーマ (YAML をパース・検証)
export { LineSchema, PierSchema, PortSchema } from "./schema.js";
export type {
  FareEntry,
  FareTable,
  Flag,
  Line,
  Pier,
  Port,
  PortLevel,
  PortRef,
  SchedulePattern,
  Stop,
  Timetable,
  Voyage,
} from "./yaml.js";
