// 港情報レベル
export type PortLevel = "major" | "minor" | "local";

// 桟橋 (乗り場)。港の下の階層で、船が実際に着く場所を表す
export interface Pier {
  name: string;
  pos: [number, number]; // [lon, lat]
}

// 港: data/ports/<id>.yaml
export interface Port {
  name: [string, string]; // [area, main]
  pos: [number, number]; // [lon, lat] 港の代表位置。piers が無ければ桟橋の位置
  level?: PortLevel;
  // 桟橋 ID → 桟橋。乗り場が 1 つの港では省略する
  piers?: Record<string, Pier>;
}

// 航路から港・桟橋を指す参照。"<港 ID>" または "<港 ID>/<桟橋 ID>"
export type PortRef = string;

// 航路規模・船種を表すフラグ
export type Flag =
  // 船種
  | "cargo"
  | "container"
  | "roro"
  | "passenger"
  | "ferry"
  | "rapid"
  | "jetfoil"
  // 航路規模
  | "national"
  | "regional"
  | "local"
  // 運航頻度
  | "seasonal"
  | "suspend";

// 時刻表の停留所通過情報
// null: 通過、string: 着発同時刻、[string, string]: [arrival, departure]
export type Stop = null | string | [string, string];

export interface Voyage {
  name?: string;
  note?: string;
  stops: Stop[];
  schedule?: Record<string, boolean>;
}

export interface Timetable {
  name: string;
  voyages: Voyage[];
}

// koyomify Pattern<string>: 文字列、または更にネストしたパターン
export type SchedulePattern = string | { [key: string]: SchedulePattern };

// 区間運賃 [港 ID, 港 ID, 円]。0 は無料
export type FareEntry = [string, string, number];

// 区間ごとの運賃表。寄港地が 3 港以上ある航路で使い、港×港の表として表示する
export interface FareTable {
  // 券種。fare と同じ「タグ::」で修飾できる (例: "adult::oneway::高速船")
  name: string;
  note?: string;
  // true のとき [発, 着, 円]。省略時は両方向とも同額
  directed?: boolean;
  fares: FareEntry[];
}

// 航路: data/lines/<id>.yaml
export interface Line {
  name: string;
  route: string;
  color?: string;
  mark?: string;
  source: string[];
  fare?: string[];
  fareTables?: FareTable[];
  notes?: string[];
  ships?: string[];
  // 港・桟橋の参照 (PortRef) → [lon, lat]
  ports: Record<string, [number, number]>;
  // 航跡座標 (Polyline の配列)
  coords?: [number, number][][];
  // 時刻表横軸 (PortRef。三角運行で重複可)
  stops: string[];
  timetables?: Record<string, Timetable>;
  // ダイヤカレンダー (パターン → timetable ID)
  schedule?: Record<string, SchedulePattern>;
  flags?: Flag[];
}
