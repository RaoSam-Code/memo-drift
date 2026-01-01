import { PhysicsScene } from './PhysicsScene';
import { Plus, List, Grid } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { NoteEditor } from './NoteEditor';
import { NoteList } from './NoteList';
import { notesStore } from '../store/notesStore';
import type { Note } from '../types/note';
import styles from './AppShell.module.css';

function AppShell() {
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'orbit' | 'list'>('orbit');
    const [editingNote, setEditingNote] = useState<Note | null>(null);

    const handleCreateOrUpdateNote = async (content: string, status: 'Normal' | 'Error' | 'Pending' | 'Canceled' | 'Reviewing') => {
        if (content.trim()) {
            if (editingNote) {
                // Update existing
                await notesStore.update({ ...editingNote, content, status });
            } else {
                // Create new
                await notesStore.create(content, status);
            }
            // Reload for now to refresh all views (easiest sync)
            window.location.reload();
        }
        setIsEditorOpen(false);
        setEditingNote(null);
    };

    const handleDeleteNote = async () => {
        if (editingNote) {
            if (confirm('Are you sure you want to delete this memory?')) {
                await notesStore.delete(editingNote.id);
                window.location.reload();
            }
        }
    };

    const handleDeleteFromList = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm('Are you sure you want to delete this memory?')) {
            await notesStore.delete(id);
            window.location.reload();
        }
    };

    const openEditorForNew = () => {
        setEditingNote(null);
        setIsEditorOpen(true);
    };

    const openEditorForNote = (note: Note) => {
        setEditingNote(note);
        setIsEditorOpen(true);
    };

    return (
        <div className={styles.container}>
            <div className={styles.noiseOverlay}></div>

            {/* Header / View Toggle */}
            <div style={{ position: 'absolute', top: '2rem', right: '2rem', zIndex: 50 }}>
                <button
                    onClick={() => setViewMode(prev => prev === 'orbit' ? 'list' : 'orbit')}
                    style={{
                        padding: '0.75rem',
                        background: 'rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(8px)',
                        borderRadius: '0.75rem',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}
                >
                    {viewMode === 'orbit' ? <List size={24} /> : <Grid size={24} />}
                </button>
            </div>

            {/* Views */}
            {viewMode === 'orbit' ? (
                <PhysicsScene />
            ) : (
                <div style={{ paddingTop: '6rem', height: '100%' }}>
                    <NoteList onOpenNote={openEditorForNote} onDeleteNote={handleDeleteFromList} />
                </div>
            )}

            {/* FAB */}
            <div className={styles.fabContainer}>
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={openEditorForNew}
                    className={styles.fab}
                >
                    <Plus size={20} strokeWidth={2.5} />
                    <span className={styles.fabText}>New Memory</span>
                </motion.button>
            </div>

            {/* Editor Modal */}
            <NoteEditor
                isOpen={isEditorOpen}
                onClose={() => { setIsEditorOpen(false); setEditingNote(null); }}
                onSave={handleCreateOrUpdateNote}
                onDelete={editingNote ? handleDeleteNote : undefined}
                initialContent={editingNote?.content}
                initialStatus={editingNote?.status}
                noteId={editingNote?.id}
            />
        </div>
    );
}

export default AppShell;
