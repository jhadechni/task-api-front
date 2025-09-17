import React, { useState } from 'react';
import type { Note } from '../types/Note';
import { NoteForm } from './NoteForm';

interface NoteCardProps {
  note: Note;
  onUpdate: (id: string, data: { title?: string; content?: string; tags?: string[] }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onExport: (id: string) => Promise<void>;
  isUpdating?: boolean;
  isDeleting?: boolean;
  isExporting?: boolean;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onUpdate,
  onDelete,
  onExport,
  isUpdating = false,
  isDeleting = false,
  isExporting = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = async (data: { title: string; content: string; tags: string[] }) => {
    try {
      await onUpdate(note.id, data);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update note:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await onDelete(note.id);
      } catch (error) {
        console.error('Failed to delete note:', error);
      }
    }
  };

  const handleExport = async () => {
    try {
      await onExport(note.id);
    } catch (error) {
      console.error('Failed to export note:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Enhanced note color selection with more variety
  const getNoteColor = (id: string) => {
    const hash = id.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    const colors = ['note-mint', 'note-pink', 'note-peach', 'note-lavender', 'note-yellow', 'note-blue'];
    return colors[Math.abs(hash) % colors.length];
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg p-6 shadow border">
        <h3 className="text-lg font-semibold mb-4">Edit Note</h3>
        <NoteForm
          initialData={{
            title: note.title,
            content: note.content,
            tags: note.tags || [],
          }}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
          submitLabel="Update Note"
          isLoading={isUpdating}
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow border">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex-1">
          {note.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsEditing(true)}
            disabled={isUpdating || isDeleting}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:opacity-50"
          >
            Edit
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting || isUpdating}
            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 disabled:opacity-50"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      <div className="text-gray-700 mb-4">
        <pre className="whitespace-pre-wrap text-sm">{note.content}</pre>
      </div>

      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-between text-xs text-gray-500 pt-4 border-t">
        <span>Created: {formatDate(note.createdAt)}</span>
        <span>Updated: {formatDate(note.updatedAt)}</span>
      </div>
    </div>
  );
};