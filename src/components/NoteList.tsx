import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import { NoteCard } from './NoteCard';
import { NoteForm } from './NoteForm';

export const NoteList: React.FC = () => {
  const {
    notes,
    allTags,
    loading,
    creating,
    updating,
    deleting,
    exporting,
    error,
    searchTerm,
    selectedTags,
    setSearchTerm,
    setSelectedTags,
    createNote,
    updateNote,
    deleteNote,
    exportToPdf,
  } = useNotes();

  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleCreateNote = async (data: { title: string; content: string; tags: string[] }) => {
    try {
      await createNote(data);
      setShowCreateForm(false);
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  };

  const handleExportNote = async (id: string) => {
    try {
      const result = await exportToPdf(id);
      // Create a temporary link to download the PDF
      const link = document.createElement('a');
      link.href = result.url;
      link.download = `note-${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Failed to export note:', error);
      alert('Failed to export note. Please try again.');
    }
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading notes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
        Error loading notes: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Notes</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className={`px-4 py-2 rounded font-medium ${
            showCreateForm 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {showCreateForm ? 'Cancel' : 'Add Note'}
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white rounded-lg p-8 shadow border mx-4">
          <h3 className="text-lg font-semibold mb-4">Create New Note</h3>
          <NoteForm
            onSubmit={handleCreateNote}
            onCancel={() => setShowCreateForm(false)}
            isLoading={creating}
          />
        </div>
      )}

      <div className="bg-white rounded-lg p-8 shadow border mx-4">
        <div className="space-y-6">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Search Notes
            </label>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search by title or content..."
            />
          </div>

          {allTags.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTagToggle(tag)}
                    className={`px-3 py-1 rounded text-sm ${
                      selectedTags.includes(tag)
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  className="text-sm text-blue-500 hover:text-blue-700"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mx-4">
        {notes.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            {searchTerm || selectedTags.length > 0 
              ? 'No notes match your search' 
              : 'No notes yet. Create your first note!'}
          </p>
        ) : (
          <p className="text-gray-600 text-sm mb-6">
            {notes.length} note{notes.length === 1 ? '' : 's'}
          </p>
        )}
      </div>

      <div className="mx-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onUpdate={updateNote}
              onDelete={deleteNote}
              onExport={handleExportNote}
              isUpdating={updating}
              isDeleting={deleting}
              isExporting={exporting}
            />
          ))}
        </div>
      </div>
    </div>
  );
};