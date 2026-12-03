export interface CompressionResult {
  file: File;
  originalSize: number;
  compressedSize: number;
  wasCompressed: boolean;
  skippedSmallFile?: boolean;
}

export const COMPRESSION_THRESHOLD_BYTES = 600 * 1024; // Only compress images larger than 600 KB

const SKIP_MIME_TYPES = new Set([
  "image/svg+xml",
  "image/gif",
]);

/**
 * Formats byte count into a human-readable KB / MB label.
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

/**
 * Compresses an image client-side using hardware-accelerated createImageBitmap + Canvas WebP encoding.
 * Preserves sharp visual quality (max 1920px longest side, WebP 0.84) while typically cutting storage usage by 70-90%.
 */
export async function compressImageForUpload(
  file: File,
  options?: { maxDimension?: number; quality?: number }
): Promise<CompressionResult> {
  const originalSize = file.size;

  if (!file.type.startsWith("image/") || SKIP_MIME_TYPES.has(file.type)) {
    return {
      file,
      originalSize,
      compressedSize: originalSize,
      wasCompressed: false,
    };
  }

  // Skip compression completely for images at or below 600 KB and upload directly
  if (originalSize <= COMPRESSION_THRESHOLD_BYTES) {
    return {
      file,
      originalSize,
      compressedSize: originalSize,
      wasCompressed: false,
      skippedSmallFile: true,
    };
  }

  const maxDimension = options?.maxDimension ?? 1920;
  const quality = options?.quality ?? 0.85;

  try {
    let sourceWidth = 0;
    let sourceHeight = 0;
    let drawSource: CanvasImageSource;
    let bitmap: ImageBitmap | null = null;
    let objectUrl: string | null = null;

    if (typeof createImageBitmap === "function") {
      bitmap = await createImageBitmap(file);
      sourceWidth = bitmap.width;
      sourceHeight = bitmap.height;
      drawSource = bitmap;
    } else {
      objectUrl = URL.createObjectURL(file);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Failed to decode image"));
        el.src = objectUrl!;
      });
      sourceWidth = img.naturalWidth || img.width;
      sourceHeight = img.naturalHeight || img.height;
      drawSource = img;
    }

    const scale =
      Math.max(sourceWidth, sourceHeight) > maxDimension
        ? maxDimension / Math.max(sourceWidth, sourceHeight)
        : 1;

    const targetWidth = Math.max(1, Math.round(sourceWidth * scale));
    const targetHeight = Math.max(1, Math.round(sourceHeight * scale));

    let blob: Blob | null = null;

    if (typeof OffscreenCanvas !== "undefined") {
      const offscreen = new OffscreenCanvas(targetWidth, targetHeight);
      const ctx = offscreen.getContext("2d");
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(drawSource, 0, 0, targetWidth, targetHeight);
        blob = await offscreen
          .convertToBlob({ type: "image/webp", quality })
          .catch(() => null);
        if (!blob || blob.type !== "image/webp") {
          blob = await offscreen
            .convertToBlob({ type: "image/jpeg", quality: 0.85 })
            .catch(() => null);
        }
      }
    }

    if (!blob) {
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Canvas 2D context unavailable");
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(drawSource, 0, 0, targetWidth, targetHeight);

      blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/webp", quality)
      );
      if (!blob || blob.type !== "image/webp") {
        blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/jpeg", 0.85)
        );
      }
    }

    if (bitmap) bitmap.close();
    if (objectUrl) URL.revokeObjectURL(objectUrl);

    if (!blob || blob.size >= originalSize) {
      return {
        file,
        originalSize,
        compressedSize: originalSize,
        wasCompressed: false,
      };
    }

    const ext = blob.type === "image/webp" ? "webp" : "jpg";
    const baseName = file.name.replace(/\.[^/.]+$/, "");
    const compressedFile = new File([blob], `${baseName}.${ext}`, {
      type: blob.type,
      lastModified: Date.now(),
    });

    return {
      file: compressedFile,
      originalSize,
      compressedSize: compressedFile.size,
      wasCompressed: true,
    };
  } catch (err) {
    console.warn("[ImageCompressor] Falling back to original file:", err);
    return {
      file,
      originalSize,
      compressedSize: originalSize,
      wasCompressed: false,
    };
  }
}
