// src/components/NoteEditor.tsx
import React, { useState, useEffect } from 'react';
import { notesAPI } from '../services/api';
import type { Note } from '../types';

interface NoteEditorProps {
  note?: Note | null;
  onSave: (note: Note) => void;
  onDelete: (noteId: string) => void;
  onCancel: () => void;
  onRefresh?: () => void; // Add refresh prop
}

const NoteEditor: React.FC<NoteEditorProps> = ({ 
  note, 
  onSave, 
  onDelete, 
  onCancel,
  onRefresh 
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [note]);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) return;

    setLoading(true);
    try {
      let savedNote: Note;
      
      if (note) {
        // Update existing note
        savedNote = await notesAPI.update(note._id, { title, content });
      } else {
        // Create new note
        savedNote = await notesAPI.create({ title, content });
      }
      
      onSave(savedNote);
      
      // Clear form after creating new note
      if (!note) {
        setTitle('');
        setContent('');
      }
      
      // Trigger refresh if provided
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!note) return;

    if (window.confirm('Are you sure you want to delete this note?')) {
      setLoading(true);
      try {
        await notesAPI.delete(note._id);
        onDelete(note._id);
        
        // Trigger refresh if provided
        if (onRefresh) {
          onRefresh();
        }
      } catch (error) {
        console.error('Error deleting note:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="note-editor">
      <h3>{note ? 'Edit Note' : 'Create New Note'}</h3>
      
      <div className="editor-form">
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="title-input"
        />
        
        <textarea
          placeholder="Note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="content-textarea"
        />
        
        <div className="editor-actions">
          <button 
            onClick={handleSave} 
            disabled={loading || !title.trim() || !content.trim()}
            className="save-button"
          >
            {loading ? 'Saving...' : note ? 'Update' : 'Create'}
          </button>
          
          {note && (
            <button 
              onClick={handleDelete} 
              disabled={loading}
              className="delete-button-editor"
            >
              Delete
            </button>
          )}
          
          {note && (
            <button 
              onClick={onCancel}
              disabled={loading}
              className="cancel-button"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;