import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { isFirebaseConfigured, storage } from "./firebase";

function compressImageToCanvas(
  file: File,
  maxDimension: number,
  quality: number
): Promise<{ dataUrl: string; blob: Blob | null }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({ dataUrl: reader.result as string, blob: null });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        canvas.toBlob(
          (blob) => resolve({ dataUrl, blob }),
          "image/jpeg",
          quality
        );
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses an uploaded image File and uploads it to Firebase Storage when configured,
 * returning a public download URL (or falling back to a compressed data URL locally).
 */
export async function readImageFileAsDataUrl(
  file: File,
  maxDimension = 1400,
  quality = 0.82,
  folder = "uploads"
): Promise<string> {
  const { dataUrl, blob } = await compressImageToCanvas(file, maxDimension, quality);

  if (isFirebaseConfigured && storage && blob) {
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storageRef = ref(storage, `${folder}/${Date.now()}-${safeName}`);
      await uploadBytes(storageRef, blob, { contentType: "image/jpeg" });
      return await getDownloadURL(storageRef);
    } catch (err) {
      console.warn("Firebase Storage upload failed, falling back to compressed data URL:", err);
    }
  }

  return dataUrl;
}
