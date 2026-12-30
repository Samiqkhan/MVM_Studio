import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import extra1 from "@/assets/portfolio-extra-1.png";
import extra2 from "@/assets/portfolio-extra-2.png";
import extra3 from "@/assets/portfolio-extra-3.png";
import extra4 from "@/assets/portfolio-extra-4.png";
import extra6 from "@/assets/portfolio-extra-6.png";

export type PortfolioAspect = "aspect-[3/4]" | "aspect-[4/3]" | "aspect-square";

export interface PortfolioItem {
  id: string;
  src: string;
  title: string;
  category: string;
  aspect: PortfolioAspect;
  topPreferred: boolean;
}

export const portfolioCategories = ["All", "Portrait", "Marriage", "Traditional", "Modern", "Candid"] as const;

export const defaultPortfolioItems: PortfolioItem[] = [
  { id: "pf-1", src: portfolio1, title: "Portraits", category: "Portrait", aspect: "aspect-[3/4]", topPreferred: true },
  { id: "pf-2", src: portfolio2, title: "Urban Night", category: "Marriage", aspect: "aspect-[4/3]", topPreferred: true },
  { id: "pf-3", src: portfolio3, title: "Coastal Light", category: "Traditional", aspect: "aspect-[4/3]", topPreferred: true },
  { id: "pf-4", src: portfolio4, title: "Geometry", category: "Traditional", aspect: "aspect-[3/4]", topPreferred: true },
  { id: "pf-5", src: portfolio5, title: "The Craftsman", category: "Modern", aspect: "aspect-[4/3]", topPreferred: true },
  { id: "pf-6", src: portfolio6, title: "Editorial", category: "Candid", aspect: "aspect-[3/4]", topPreferred: true },
  { id: "pf-7", src: extra1, title: "Misty Peaks", category: "Traditional", aspect: "aspect-[4/3]", topPreferred: false },
  { id: "pf-8", src: extra2, title: "Silver Avant-Garde", category: "Candid", aspect: "aspect-[3/4]", topPreferred: false },
  { id: "pf-9", src: extra3, title: "Geometric Shadows", category: "Traditional", aspect: "aspect-[4/3]", topPreferred: false },
  { id: "pf-10", src: extra4, title: "Neon Reflections", category: "Marriage", aspect: "aspect-[3/4]", topPreferred: false },
  { id: "pf-11", src: extra6, title: "The Wise One", category: "Portrait", aspect: "aspect-[3/4]", topPreferred: false },
];

const STORAGE_KEY = "mvm_portfolio_items";
export const PORTFOLIO_UPDATED_EVENT = "mvm_portfolio_updated";

let portfolioListenerInitialized = false;

export function initPortfolioSync(): void {
  if (portfolioListenerInitialized || !isFirebaseConfigured || !db) return;
  portfolioListenerInitialized = true;
  onSnapshot(
    doc(db, "site_content", "portfolio"),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (Array.isArray(data?.items) && data.items.length > 0) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.items));
          window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
        }
      }
    },
    (err) => console.warn("Firestore portfolio sync error:", err)
  );
}

export function getPortfolioItems(): PortfolioItem[] {
  initPortfolioSync();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPortfolioItems;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultPortfolioItems;
  } catch {
    return defaultPortfolioItems;
  }
}

export function savePortfolioItems(items: PortfolioItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
  if (isFirebaseConfigured && db) {
    setDoc(doc(db, "site_content", "portfolio"), { items }).catch((err) =>
      console.warn("Firestore portfolio save error:", err)
    );
  }
}

export function resetPortfolioItems(): PortfolioItem[] {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
  return defaultPortfolioItems;
}
