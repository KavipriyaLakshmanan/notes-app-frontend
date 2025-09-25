// src/components/NoteList.tsx
import React from 'react';

// Material-UI Icons
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FolderIcon from '@mui/icons-material/Folder';
import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
  selectedNote: Note | null;
  onNoteSelect: (note: Note) => void;
  onNoteEdit: (note: Note) => void;
  onNoteDelete: (noteId: string) => void;
  searchMode?: boolean;
}

const NoteList: React.FC<NoteListProps> = ({ 
  notes, 
  selectedNote, 
  onNoteSelect, 
  onNoteEdit,
  onNoteDelete,
  searchMode = false 
}) => {
  if (notes.length === 0) {
    return (
      <div className="note-list">
        <div className="empty-state">
          <FolderIcon className="empty-state-icon" />
          <h4>No notes found</h4>
          <p>{searchMode ? 'Try a different search term' : 'Create your first note to get started!'}</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const truncateContent = (content: string, maxLength: number = 120) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const getSimilarityBadge = (similarity?: number) => {
    if (!similarity || similarity === 0) return null;
    
    const percentage = Math.round(similarity * 100);
    return (
      <span className="similarity-badge" title={`${percentage}% match`}>
        {percentage}% match
      </span>
    );
  };

  const handleEditClick = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation();
    onNoteEdit(note);
  };

  const handleDeleteClick = (e: React.MouseEvent, noteId: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      onNoteDelete(noteId);
    }
  };

  return (
    <div className="note-list" style={{ height: '30%' }}>
      {notes.map((note) => (
        <div
          key={note._id}
          className={`note-item ${selectedNote?._id === note._id ? 'selected' : ''}`}
          onClick={() => onNoteSelect(note)}
        >
          <div className="note-item-header">
            <h4 className="note-title">{note.title || 'Untitled'}</h4>
            <div className="note-actions">
              <button 
                className="edit-button"
                onClick={(e) => handleEditClick(e, note)}
                title="Edit note"
              >
                <EditIcon fontSize="small" />
              </button>
              <button 
                className="delete-button"
                onClick={(e) => handleDeleteClick(e, note._id)}
                title="Delete note"
              >
                <DeleteIcon fontSize="small" />
              </button>
            </div>
          </div>
          
          {searchMode && getSimilarityBadge(note.similarity)}
          
          <p className="note-preview">
            {truncateContent(note.content)}
          </p>
          
          <div className="note-meta">
            <span className="note-date">
              {formatDate(note.updatedAt)}
            </span>
            <span className="note-length">
              {note.content.length} chars
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;