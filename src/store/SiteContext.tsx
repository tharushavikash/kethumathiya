import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultContent, type SiteContent } from "@/data/site";

const CONTENT_KEY = "kethumathiya.site.v1";
const INQUIRY_KEY = "kethumathiya.inquiries.v1";

export type Inquiry = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  eventType: string;
  guests: string;
  date: string;
  message: string;
};

type Ctx = {
  content: SiteContent;
  patch: (path: string, value: unknown) => void;
  patchList: (path: string, list: unknown[]) => void;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  reset: () => void;
  exportJSON: () => string;
  importJSON: (raw: string) => boolean;
  inquiries: Inquiry[];
  addInquiry: (i: Omit<Inquiry, "id" | "createdAt">) => void;
  removeInquiry: (id: string) => void;
  clearInquiries: () => void;
};

const SiteContext = createContext<Ctx | null>(null);

/** deep-merge saved content over defaults so new fields never go missing */
function merge<T>(base: T, saved: unknown): T {
  if (saved === null || saved === undefined) return base;
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (typeof base === "object" && typeof saved === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? merge((base as Record<string, unknown>)[k], v) : v;
    }
    return out as T;
  }
  return (saved as T) ?? base;
}

function setPath(obj: Record<string, unknown>, path: string, value: unknown) {
  const keys = path.split(".");
  const clone: Record<string, unknown> = { ...obj };
  let cursor: Record<string, unknown> = clone;
  keys.forEach((key, i) => {
    if (i === keys.length - 1) {
      cursor[key] = value;
    } else {
      const next = cursor[key];
      const step = (Array.isArray(next) ? [...next] : { ...(next as object) }) as Record<string, unknown>;
      cursor[key] = step;
      cursor = step;
    }
  });
  return clone;
}

function readInquiries(): Inquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const raw = localStorage.getItem(CONTENT_KEY);
      return raw ? merge(defaultContent, JSON.parse(raw)) : defaultContent;
    } catch {
      return defaultContent;
    }
  });
  const [inquiries, setInquiries] = useState<Inquiry[]>(() =>
    typeof window === "undefined" ? [] : readInquiries()
  );

  useEffect(() => {
    try {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
    } catch {
      /* storage full or blocked — the page still works for this session */
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRY_KEY, JSON.stringify(inquiries));
    } catch {
      /* ignore */
    }
  }, [inquiries]);

  const patch = useCallback((path: string, value: unknown) => {
    setContent((prev) => setPath(prev as unknown as Record<string, unknown>, path, value) as SiteContent);
  }, []);

  const patchList = useCallback((path: string, list: unknown[]) => {
    setContent((prev) => setPath(prev as unknown as Record<string, unknown>, path, list) as SiteContent);
  }, []);

  const reset = useCallback(() => {
    setContent(defaultContent);
    try {
      localStorage.removeItem(CONTENT_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const exportJSON = useCallback(() => JSON.stringify(content, null, 2), [content]);

  const importJSON = useCallback((raw: string) => {
    try {
      const parsed = JSON.parse(raw);
      setContent(merge(defaultContent, parsed));
      return true;
    } catch {
      return false;
    }
  }, []);

  const addInquiry = useCallback((i: Omit<Inquiry, "id" | "createdAt">) => {
    setInquiries((prev) => [
      { ...i, id: `inq_${Date.now()}`, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  }, []);

  const removeInquiry = useCallback((id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearInquiries = useCallback(() => setInquiries([]), []);

  const value = useMemo(
    () => ({
      content,
      patch,
      patchList,
      setContent,
      reset,
      exportJSON,
      importJSON,
      inquiries,
      addInquiry,
      removeInquiry,
      clearInquiries,
    }),
    [content, patch, patchList, reset, exportJSON, importJSON, inquiries, addInquiry, removeInquiry, clearInquiries]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
