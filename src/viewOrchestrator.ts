import {
  COLORS,
  HUMAN_COLORS,
  RangeType,
  hexToRgb,
  type EventGroup,
  type ParseResult,
} from "@markwhen/parser";
import {
  attachIframeViewHost,
  type ColorMap,
  type DocumentState,
  type Sourced,
  type TimelineSpecificRequests,
  type ViewHostConnection,
  type ViewThemePayload,
} from "@markwhen/view-client";
import { toRaw } from "vue";

export const createViewTheme = (isDark: boolean): ViewThemePayload => ({
  id: isDark ? "default:dark" : "default:light",
  isDark,
  colorScheme: isDark ? "dark" : "light",
  tokens: {},
});

export const toCloneable = <T>(value: T): T => {
  const raw = toRaw(value);
  if (raw === null || raw === undefined || typeof raw !== "object") {
    return raw;
  }
  if (raw instanceof Date) {
    return new Date(raw.getTime()) as unknown as T;
  }
  if (Array.isArray(raw)) {
    return raw.map((item) => toCloneable(item)) as unknown as T;
  }
  const out: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (typeof entry === "function" || typeof entry === "symbol") {
      continue;
    }
    out[key] = toCloneable(entry);
  }
  return out as T;
};

export const colorMapFromParseResult = (parsed: ParseResult): ColorMap => {
  const map: Record<string, string> = {};
  let colorIndex = 0;
  for (const range of parsed.ranges ?? []) {
    if (range.type !== RangeType.Tag || !range.content?.tag) {
      continue;
    }
    const tag = range.content.tag as string;
    if (map[tag]) {
      continue;
    }
    const headerDefinition = parsed.header?.[")" + tag];
    const tagColorDefinition: string | undefined =
      (typeof headerDefinition === "string" && headerDefinition) ||
      (typeof headerDefinition === "object" &&
        headerDefinition !== null &&
        "color" in headerDefinition &&
        typeof headerDefinition.color === "string" &&
        headerDefinition.color) ||
      undefined;
    if (tagColorDefinition) {
      const humanColorIndex = HUMAN_COLORS.indexOf(tagColorDefinition);
      if (humanColorIndex === -1) {
        const rgb = hexToRgb(tagColorDefinition);
        map[tag] = rgb ?? COLORS[colorIndex++ % COLORS.length];
      } else {
        map[tag] = COLORS[humanColorIndex];
      }
    } else {
      map[tag] = COLORS[colorIndex++ % COLORS.length];
    }
  }
  return { default: map };
};

export const buildDocumentState = (
  key: string,
  rawText: string,
  parsed: ParseResult,
): DocumentState =>
  toCloneable({
    key,
    rawText,
    parsed,
    transformed: parsed.events as Sourced<EventGroup>,
    colorMap: colorMapFromParseResult(parsed),
  });

export interface EmbeddedViewBridge {
  pushDocument: (doc: DocumentState) => void;
  pushTheme: (theme: ViewThemePayload) => void;
  close: () => void;
}

export const attachV2View = (
  iframe: HTMLIFrameElement,
  url: string,
  getDocument: () => DocumentState,
  getTheme: () => ViewThemePayload,
): EmbeddedViewBridge => {
  const expectedOrigin = new URL(url).origin;
  const conn: ViewHostConnection<TimelineSpecificRequests> =
    attachIframeViewHost<TimelineSpecificRequests>({
      iframe,
      expectedOrigin,
      getInitialSnapshot: () => ({
        theme: toCloneable(getTheme()),
        document: toCloneable(getDocument()),
      }),
    });
  conn.pushTheme(toCloneable(getTheme()));
  conn.pushDocument(toCloneable(getDocument()));

  return {
    pushDocument(doc: DocumentState) {
      conn.pushDocument(toCloneable(doc));
    },
    pushTheme(theme: ViewThemePayload) {
      conn.pushTheme(toCloneable(theme));
    },
    close() {
      conn.close();
    },
  };
};
