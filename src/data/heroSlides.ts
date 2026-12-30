import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import heroBg from "@/assets/hero-bg.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";

export const HERO_SLIDE_COUNT = 4;
export const defaultHeroSlides: string[] = [heroBg, portfolio2, portfolio3, portfolio5];

const STORAGE_KEY = "mvm_hero_slides";
export const HERO_SLIDES_UPDATED_EVENT = "mvm_hero_slides_updated";

let heroListenerInitialized = false;

export function initHeroSlidesSync(): void {
  if (heroListenerInitialized || !isFirebaseConfigured || !db) return;
  heroListenerInitialized = true;
  onSnapshot(
    doc(db, "site_content", "heroSlides"),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (Array.isArray(data?.slides)) {
          const normalized = defaultHeroSlides.map((fallback, idx) => {
            const val = data.slides[idx];
            return typeof val === "string" && val.trim().length > 0 ? val : fallback;
          });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
          window.dispatchEvent(new Event(HERO_SLIDES_UPDATED_EVENT));
        }
      }
    },
    (err) => console.warn("Firestore heroSlides sync error:", err)
  );
}

export function getHeroSlides(): string[] {
  initHeroSlidesSync();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultHeroSlides;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultHeroSlides;
    return defaultHeroSlides.map((fallback, idx) => {
      const val = parsed[idx];
      return typeof val === "string" && val.trim().length > 0 ? val : fallback;
    });
  } catch {
    return defaultHeroSlides;
  }
}

export function saveHeroSlides(slides: string[]): void {
  const normalized = defaultHeroSlides.map((fallback, idx) => {
    const val = slides[idx];
    return typeof val === "string" && val.trim().length > 0 ? val : fallback;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new Event(HERO_SLIDES_UPDATED_EVENT));
  if (isFirebaseConfigured && db) {
    setDoc(doc(db, "site_content", "heroSlides"), { slides: normalized }).catch((err) =>
      console.warn("Firestore heroSlides save error:", err)
    );
  }
}

export function resetHeroSlides(): string[] {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(HERO_SLIDES_UPDATED_EVENT));
  return defaultHeroSlides;
}
