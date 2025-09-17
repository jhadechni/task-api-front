import { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client/react';
import {
  GET_NOTES,
  CREATE_NOTE,
  UPDATE_NOTE,
  DELETE_NOTE,
  EXPORT_NOTE_TO_PDF,
} from '../services/graphql';
import type {
  GetNotesData,
  CreateNoteData,
  UpdateNoteData,
  DeleteNoteData,
  ExportNoteToPdfData,
} from '../services/graphql';
import type { Note, CreateNoteInput, UpdateNoteInput } from '../types/Note';

export const useNotes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Queries
  const { data, loading, error, refetch } = useQuery<GetNotesData>(GET_NOTES);

  // Mutations
  const [createNoteMutation, { loading: creating }] = useMutation<CreateNoteData>(CREATE_NOTE, {
    refetchQueries: [{ query: GET_NOTES }],
  });

  const [updateNoteMutation, { loading: updating }] = useMutation<UpdateNoteData>(UPDATE_NOTE, {
    refetchQueries: [{ query: GET_NOTES }],
  });

  const [deleteNoteMutation, { loading: deleting }] = useMutation<DeleteNoteData>(DELETE_NOTE, {
    refetchQueries: [{ query: GET_NOTES }],
  });

  const [exportNoteMutation, { loading: exporting }] = useMutation<ExportNoteToPdfData>(EXPORT_NOTE_TO_PDF);

  // Helper functions
  const createNote = async (input: CreateNoteInput): Promise<Note> => {
    const result = await createNoteMutation({ variables: { input } });
    if (result.data?.createNote) {
      return result.data.createNote;
    }
    throw new Error('Failed to create note');
  };

  const updateNote = async (id: string, input: UpdateNoteInput): Promise<Note> => {
    const result = await updateNoteMutation({ variables: { id, input } });
    if (result.data?.updateNote) {
      return result.data.updateNote;
    }
    throw new Error('Failed to update note');
  };

  const deleteNote = async (id: string): Promise<boolean> => {
    const result = await deleteNoteMutation({ variables: { id } });
    return result.data?.deleteNote ?? false;
  };

  const exportToPdf = async (id: string): Promise<{ url: string; expiresAt: string }> => {
    const result = await exportNoteMutation({ variables: { id } });
    if (result.data?.exportNoteToPdf) {
      return result.data.exportNoteToPdf;
    }
    throw new Error('Failed to export note');
  };

  // Filter notes based on search and tags
  const filteredNotes = data?.notes?.filter((note) => {
    const matchesSearch = !searchTerm ||
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTags = selectedTags.length === 0 ||
      selectedTags.every(tag => note.tags?.includes(tag));

    return matchesSearch && matchesTags;
  }) || [];

  // Get all unique tags
  const allTags = Array.from(
    new Set(data?.notes?.flatMap(note => note.tags || []) || [])
  ).sort();

  return {
    // Data
    notes: filteredNotes,
    allTags,

    // Loading states
    loading,
    creating,
    updating,
    deleting,
    exporting,

    // Error state
    error,

    // Filter state
    searchTerm,
    selectedTags,
    setSearchTerm,
    setSelectedTags,

    // Actions
    createNote,
    updateNote,
    deleteNote,
    exportToPdf,
    refetch,
  };
};