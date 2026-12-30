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
import extra5 from "@/assets/portfolio-extra-5.png";
import extra6 from "@/assets/portfolio-extra-6.png";
import heroBg from "@/assets/hero-bg.jpg";

export interface ServiceDefinition {
  id: string;
  number: string;
  iconName:
    | "Camera"
    | "Video"
    | "Sparkles"
    | "Film"
    | "Navigation"
    | "Monitor"
    | "RotateCw"
    | "BookOpen"
    | "Tv"
    | "Frame";
  title: string;
  description: string;
  highlights: string[];
  defaultImages: [string, string, string];
}

export const SERVICE_DEFINITIONS: ServiceDefinition[] = [
  {
    id: "srv-01",
    number: "01",
    iconName: "Camera",
    title: "Traditional Photography",
    description:
      "Classic, well-lit coverage of every ritual, family portrait, and key ceremony moment.",
    highlights: ["Ceremony Coverage", "Group Portraits"],
    defaultImages: [portfolio1, portfolio3, portfolio4],
  },
  {
    id: "srv-02",
    number: "02",
    iconName: "Video",
    title: "Traditional Videography",
    description:
      "Complete, continuous video documentation preserving speeches, rituals, and celebrations.",
    highlights: ["Full Event Recording", "Crisp Audio"],
    defaultImages: [heroBg, portfolio2, portfolio5],
  },
  {
    id: "srv-03",
    number: "03",
    iconName: "Sparkles",
    title: "Candid Photography",
    description:
      "Unscripted, emotion-rich storytelling capturing genuine smiles, tears, and spontaneous joy.",
    highlights: ["Natural Moments", "Artistic Framing"],
    defaultImages: [portfolio6, extra2, extra6],
  },
  {
    id: "srv-04",
    number: "04",
    iconName: "Film",
    title: "Candid Videography",
    description:
      "Cinematic highlight films and teaser reels crafted with stabilized motion and color grading.",
    highlights: ["Cinematic Reels", "Storytelling Edit"],
    defaultImages: [extra4, portfolio2, portfolio6],
  },
  {
    id: "srv-05",
    number: "05",
    iconName: "Navigation",
    title: "Drone Shoot",
    description:
      "Sweeping 4K aerial perspectives of venues, grand entries, and outdoor celebrations.",
    highlights: ["4K Aerials", "Venue Sweeps"],
    defaultImages: [extra1, portfolio3, heroBg],
  },
  {
    id: "srv-06",
    number: "06",
    iconName: "Monitor",
    title: "LCD Screen",
    description:
      "Large 12×8 LED/LCD display setups for live event viewing, with optional live mixing console.",
    highlights: ["12×8 Display", "Live Mixing Option"],
    defaultImages: [portfolio5, extra3, portfolio2],
  },
  {
    id: "srv-07",
    number: "07",
    iconName: "RotateCw",
    title: "360° Selfie Booth",
    description:
      "Interactive 360-degree spinning booth creating fun, share-ready slow-motion guest videos.",
    highlights: ["Instant Sharing", "Guest Entertainment"],
    defaultImages: [extra4, extra2, portfolio6],
  },
  {
    id: "srv-08",
    number: "08",
    iconName: "BookOpen",
    title: "Album (with Bag)",
    description:
      "Premium handcrafted photo albums delivered with a protective custom carry bag.",
    highlights: ["Custom Layout", "Protective Bag"],
    defaultImages: [extra5, portfolio1, portfolio4],
  },
  {
    id: "srv-09",
    number: "09",
    iconName: "Tv",
    title: "Plasma TV",
    description:
      "High-definition plasma display screens for stage-side slideshows and reception halls.",
    highlights: ["HD Display", "Stage & Hall Setup"],
    defaultImages: [portfolio2, extra3, portfolio5],
  },
  {
    id: "srv-10",
    number: "10",
    iconName: "Frame",
    title: "Photo Frames",
    description:
      "Custom archival-grade photo framing available in sizes ranging from 6×4 up to 40×60.",
    highlights: ["Sizes 6×4 to 40×60", "Ready to Hang"],
    defaultImages: [portfolio4, extra6, portfolio1],
  },
];

export type ServiceImagesMap = Record<string, [string, string, string]>;

const STORAGE_KEY = "mvm_service_images";
export const SERVICE_IMAGES_UPDATED_EVENT = "mvm_service_images_updated";

export function getDefaultServiceImagesMap(): ServiceImagesMap {
  const map: ServiceImagesMap = {};
  for (const srv of SERVICE_DEFINITIONS) {
    map[srv.id] = [...srv.defaultImages] as [string, string, string];
  }
  return map;
}

let servicesListenerInitialized = false;

export function initServiceImagesSync(): void {
  if (servicesListenerInitialized || !isFirebaseConfigured || !db) return;
  servicesListenerInitialized = true;
  onSnapshot(
    doc(db, "site_content", "serviceImages"),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (data?.images && typeof data.images === "object") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.images));
          window.dispatchEvent(new Event(SERVICE_IMAGES_UPDATED_EVENT));
        }
      }
    },
    (err) => console.warn("Firestore serviceImages sync error:", err)
  );
}

export function getServiceImagesMap(): ServiceImagesMap {
  initServiceImagesSync();
  const defaults = getDefaultServiceImagesMap();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return defaults;

    const merged: ServiceImagesMap = { ...defaults };
    for (const srv of SERVICE_DEFINITIONS) {
      const entry = parsed[srv.id];
      if (Array.isArray(entry)) {
        merged[srv.id] = [0, 1, 2].map((idx) => {
          const val = entry[idx];
          return typeof val === "string" && val.trim().length > 0
            ? val
            : srv.defaultImages[idx];
        }) as [string, string, string];
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

export function saveServiceImagesMap(map: ServiceImagesMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  window.dispatchEvent(new Event(SERVICE_IMAGES_UPDATED_EVENT));
  if (isFirebaseConfigured && db) {
    setDoc(doc(db, "site_content", "serviceImages"), { images: map }).catch((err) =>
      console.warn("Firestore serviceImages save error:", err)
    );
  }
}

export function resetServiceImagesMap(): ServiceImagesMap {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(SERVICE_IMAGES_UPDATED_EVENT));
  return getDefaultServiceImagesMap();
}
