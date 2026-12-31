import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export const defaultReviews: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Sarah Jenkins",
    role: "Bride",
    content:
      "The way they captured our wedding wasn't just photography; it was visual poetry. Every emotion was frozen in time perfectly.",
    rating: 5,
  },
  {
    id: "rev-2",
    name: "Marcus Chen",
    role: "Creative Director",
    content:
      "Unparalleled attention to detail. The lighting and composition in their portraits are truly world-class. A rare talent.",
    rating: 5,
  },
  {
    id: "rev-3",
    name: "Elena Rodriguez",
    role: "Candid Editor",
    content:
      "Working with MVM Studio was a revelation. They understand shadow and form better than any photographer I've collaborated with.",
    rating: 5,
  },
  {
    id: "rev-4",
    name: "David Thompson",
    role: "Architect",
    content:
      "They managed to capture the soul of my building designs. The geometry and symmetry in their architectural shots are flawless.",
    rating: 5,
  },
  {
    id: "rev-5",
    name: "Sophia Laurent",
    role: "Art Collector",
    content:
      "The fine art prints I ordered are breathtaking. The depth and texture of the prints make them the centerpiece of my home.",
    rating: 5,
  },
  {
    id: "rev-6",
    name: "James Wilson",
    role: "Event Planner",
    content:
      "Reliable, professional, and exceptionally gifted. They have a knack for being everywhere and nowhere at the same time.",
    rating: 5,
  },
];

const STORAGE_KEY = "mvm_reviews";
export const REVIEWS_UPDATED_EVENT = "mvm_reviews_updated";

let reviewsListenerInitialized = false;

export function initReviewsSync(): void {
  if (reviewsListenerInitialized || !isFirebaseConfigured || !db) return;
  reviewsListenerInitialized = true;
  onSnapshot(
    doc(db, "site_content", "reviews"),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (Array.isArray(data?.items) && data.items.length > 0) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.items));
          window.dispatchEvent(new Event(REVIEWS_UPDATED_EVENT));
        }
      }
    },
    (err) => console.warn("Firestore reviews sync error:", err)
  );
}

export function getReviews(): ReviewItem[] {
  initReviewsSync();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultReviews;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultReviews;
  } catch {
    return defaultReviews;
  }
}

export function saveReviews(items: ReviewItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(REVIEWS_UPDATED_EVENT));
  if (isFirebaseConfigured && db) {
    setDoc(doc(db, "site_content", "reviews"), { items }).catch((err) =>
      console.warn("Firestore reviews save error:", err)
    );
  }
}
