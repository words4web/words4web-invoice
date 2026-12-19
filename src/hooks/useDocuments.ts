"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getSavedDocuments,
  getDocumentById,
  saveDocument,
  deleteDocument,
  duplicateDocument,
} from "@/services/documentService";
import { SavedDocument } from "@/types/document";

export const DOCUMENT_KEYS = {
  all: ["documents"] as const,
  detail: (id: string) => ["documents", id] as const,
};

export function useDocumentsQuery() {
  return useQuery({
    queryKey: DOCUMENT_KEYS.all,
    queryFn: getSavedDocuments,
  });
}

export function useDocumentQuery(id: string | null) {
  return useQuery({
    queryKey: DOCUMENT_KEYS.detail(id || ""),
    queryFn: () => getDocumentById(id!),
    enabled: Boolean(id),
  });
}

export function useSaveDocumentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (doc: Omit<SavedDocument, "updatedAt">) => saveDocument(doc),
    onSuccess: (saved) => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_KEYS.all });
      if (saved?.id) {
        queryClient.setQueryData(DOCUMENT_KEYS.detail(saved.id), saved);
      }
    },
  });
}

export function useDeleteDocumentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: (updatedList) => {
      queryClient.setQueryData(DOCUMENT_KEYS.all, updatedList);
    },
  });
}

export function useDuplicateDocumentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => duplicateDocument(id),
    onSuccess: (updatedList) => {
      queryClient.setQueryData(DOCUMENT_KEYS.all, updatedList);
    },
  });
}
