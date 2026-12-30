import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";

export interface Lead {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  package: string;
  service: string;
  message: string;
  timestamp: string;
  status: string;
}

const STORAGE_KEY = "mvm_leads";
const LEADS_UPDATED_EVENT = "mvm_leads_updated";

export function getLocalLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalLeads(leads: Lead[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  window.dispatchEvent(new Event(LEADS_UPDATED_EVENT));
}

export async function createLead(lead: Lead): Promise<void> {
  const updated = [lead, ...getLocalLeads()];
  saveLocalLeads(updated);

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, "leads", lead.id), lead);
  }
}

export async function updateLeadStatus(id: string, status: string): Promise<void> {
  const updated = getLocalLeads().map((l) => (l.id === id ? { ...l, status } : l));
  saveLocalLeads(updated);

  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, "leads", id), { status });
  }
}

export async function deleteLeadById(id: string): Promise<void> {
  const updated = getLocalLeads().filter((l) => l.id !== id);
  saveLocalLeads(updated);

  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, "leads", id));
  }
}

export function subscribeToLeads(onChange: (leads: Lead[]) => void): () => void {
  onChange(getLocalLeads());

  const handleLocal = () => onChange(getLocalLeads());
  window.addEventListener(LEADS_UPDATED_EVENT, handleLocal);

  if (isFirebaseConfigured && db) {
    const q = query(collection(db, "leads"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const remoteLeads = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Lead, "id">),
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remoteLeads));
        onChange(remoteLeads);
      },
      (err) => {
        console.warn("Firestore leads listener error:", err);
      }
    );
    return () => {
      window.removeEventListener(LEADS_UPDATED_EVENT, handleLocal);
      unsubscribe();
    };
  }

  return () => {
    window.removeEventListener(LEADS_UPDATED_EVENT, handleLocal);
  };
}
