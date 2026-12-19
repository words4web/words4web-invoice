import { SavedDocument } from "@/types/document";
import { apiFetch } from "@/lib/api";

interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export async function getSavedDocuments(): Promise<SavedDocument[]> {
  if (typeof window === "undefined") return [];
  const res = await apiFetch<ApiResponse<SavedDocument[]>>("/documents");
  return Array.isArray(res?.data) ? res.data : [];
}

export async function saveDocument(
  doc: Omit<SavedDocument, "updatedAt">,
): Promise<SavedDocument> {
  const res = await apiFetch<ApiResponse<SavedDocument>>("/documents", {
    method: "POST",
    body: JSON.stringify(doc),
  });
  return res.data;
}

export async function deleteDocument(id: string): Promise<SavedDocument[]> {
  await apiFetch(`/documents/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  return getSavedDocuments();
}

export async function getDocumentById(
  id: string,
): Promise<SavedDocument | undefined> {
  try {
    const res = await apiFetch<ApiResponse<SavedDocument>>(
      `/documents/${encodeURIComponent(id)}`,
    );
    return res?.data;
  } catch {
    return undefined;
  }
}

export async function duplicateDocument(id: string): Promise<SavedDocument[]> {
  await apiFetch(`/documents/${encodeURIComponent(id)}/duplicate`, {
    method: "POST",
  });
  return getSavedDocuments();
}
