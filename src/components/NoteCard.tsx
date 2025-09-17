import React, { useState } from 'react';
import type { Note } from '../types/Note';
import { NoteForm } from './NoteForm';
import { Pencil, FileDown, Trash2, LoaderCircle } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  onUpdate: (id: string, data: { title?: string; content?: string; tags?: string[] }) => Promise<Note>;
  onDelete: (id: string) => Promise<boolean>;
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

  const getNoteColor = (id: string) => {
    const hash = id.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    const colors = ['note--mint', 'note--pink', 'note--peach', 'note--yellow', 'note--blue', 'note--white'];
    return colors[Math.abs(hash) % colors.length];
  };

  if (isEditing) {
    return (
      <div className={`note-card ${getNoteColor(note.id)}`}>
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
    <div className={`note-card ${getNoteColor(note.id)} note-pin`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-gray-900 flex-1 pr-4 handwritten">
          {note.title}
        </h3>
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setIsEditing(true)}
            disabled={isUpdating || isDeleting}
            className="p-2 text-gray-600 hover:bg-black/10 rounded-full transition-colors disabled:opacity-50"
            aria-label="Edit Note"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="p-2 text-gray-600 hover:bg-black/10 rounded-full transition-colors disabled:opacity-50"
            aria-label="Export Note"
          >
            {isExporting ? <LoaderCircle size={16} className="animate-spin" /> : <FileDown size={16} />}
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting || isUpdating}
            className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors disabled:opacity-50"
            aria-label="Delete Note"
          >
            {isDeleting ? <LoaderCircle size={16} className="animate-spin" /> : <Trash2 size={16} />}
          </button>
        </div>
      </div>

      <div className="text-gray-800 mb-4 leading-relaxed">
        <pre className="whitespace-pre-wrap font-sans text-base">{note.content}</pre>
      </div>

      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="metadata-chip"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-between text-xs text-gray-500 pt-4 border-t border-black/10">
        <span>Created: {formatDate(note.createdAt)}</span>
        <span>Updated: {formatDate(note.updatedAt)}</span>
      </div>
    </div>
  );
};