// src/components/Dashboard.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Note, SearchMode, User } from '../types';
import { notesAPI, searchAPI } from '../services/api';
import { authUtils } from '../utils/auth';
import SearchBar from './SearchBar';
import NoteList from './NoteList';
import NoteEditor from './NoteEditor';

// Material-UI Icons
import LogoutIcon from '@mui/icons-material/Logout';
import RefreshIcon from '@mui/icons-material/Refresh';
import NoteAddIcon from '@mui/icons-material/NoteAdd';

const Dashboard: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const currentUser = authUtils.getUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    fetchNotes();
  }, [refreshTrigger, navigate]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const userNotes = await notesAPI.getAll();
      setNotes(userNotes);
      setFilteredNotes(userNotes);
    } catch (error: any) {
      console.error('Error fetching notes:', error);
      // If unauthorized, redirect to login
      if (error.response?.status === 401) {
        authUtils.logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authUtils.logout();
    setUser(null);
  navigate('/login', { replace: true });
  };

  const handleSearch = async (query: string, mode: SearchMode) => {
    if (!query.trim()) {
      setFilteredNotes(notes);
      setIsSearching(false);
      return;
    }

    try {
      setLoading(true);
      setIsSearching(true);
      const results = await searchAPI.search(query, mode);
      setFilteredNotes(results);
    } catch (error) {
      console.error('Error searching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setFilteredNotes(notes);
    setIsSearching(false);
  };

  const handleNoteSelect = (note: Note) => {
    setSelectedNote(note);
  };

  const handleNoteEdit = (note: Note) => {
    setSelectedNote(note);
  };

  const handleNoteDelete = async (noteId: string) => {
    try {
      await notesAPI.delete(noteId);
      setRefreshTrigger(prev => prev + 1);
      if (selectedNote && selectedNote._id === noteId) {
        setSelectedNote(null);
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const handleNoteSave = async (savedNote: Note) => {
    try {
      setRefreshTrigger(prev => prev + 1);
      if (selectedNote && selectedNote._id === savedNote._id) {
        setSelectedNote(savedNote);
      }
    } catch (error) {
      console.error('Error handling note save:', error);
    }
  };

  const handleNewNote = () => {
    setSelectedNote(null);
  };

  const refreshNotes = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      {/* Fixed Navbar */}
      <nav className="navbar fixed-navbar">
        <div className="navbar-left">
          <h1 className="navbar-welcome">Welcome,<span style={{color:'Highlight'}}>  {user.username}</span>!</h1>
        </div>
        <div className="navbar-right">
          <button onClick={refreshNotes} className="navbar-button refresh-button" title="Refresh notes">
            <RefreshIcon className="button-icon" />
            <span className="button-text">Refresh</span>
          </button>
          <button onClick={handleLogout} className="navbar-button logout-button">
            <LogoutIcon className="button-icon" />
            <span className="button-text">Logout</span>
          </button>
        </div>
      </nav>

      {/* Main Content with padding for fixed navbar */}
      <div className="dashboard-content" style={{ paddingTop: '80px' }}>
        <div className="search-section">
          <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />
          {isSearching && <p className="search-indicator">Showing search results</p>}
        </div>

        <div className="notes-layout">
          <div className="notes-sidebar">
            <div className="sidebar-header">
              <h3>
                <NoteAddIcon className="header-icon" />
               Notes <span style={{color:'ButtonText'}}>({filteredNotes.length}) </span>
              </h3>
              <button onClick={handleNewNote} className="new-note-button">
                <NoteAddIcon className="button-icon" />
                New Note
              </button>
            </div>
            
            {loading ? (
              <div className="loading">Loading your notes...</div>
            ) : (

              <NoteList
                notes={filteredNotes}
                selectedNote={selectedNote}
                onNoteSelect={handleNoteSelect}
                onNoteEdit={handleNoteEdit}
                onNoteDelete={handleNoteDelete}
                searchMode={isSearching}
              />

            )}
          </div>

          <div className="notes-editor">
            <NoteEditor
              note={selectedNote}
              onSave={handleNoteSave}
              onDelete={handleNoteDelete}
              onCancel={() => setSelectedNote(null)}
              onRefresh={refreshNotes}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;