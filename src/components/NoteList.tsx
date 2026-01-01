import React, { useEffect, useState } from 'react';
import { notesStore } from '../store/notesStore';
import type { Note } from '../types/note';
import { Trash2, Pin } from 'lucide-react';
import styles from './NoteList.module.css';

// Simple cx helper
function cx(...args: (string | undefined | null | false)[]) {
    return args.filter(Boolean).join(' ');
}

interface NoteListProps {
    onOpenNote: (note: Note) => void;
    onDeleteNote: (id: string, e: React.MouseEvent) => void;
}

export const NoteList: React.FC<NoteListProps> = ({ onOpenNote, onDeleteNote }) => {
    const [notes, setNotes] = useState<Note[]>([]);

    useEffect(() => {
        const loadNotes = async () => {
            const allNotes = await notesStore.getAll();
            // Sort by newest first
            allNotes.sort((a, b) => b.createdAt - a.createdAt);
            setNotes(allNotes);
        };
        loadNotes();
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.list}>
                {notes.map(note => (
                    <div
                        key={note.id}
                        className={styles.item}
                        onClick={() => onOpenNote(note)}
                    >
                        <div className={styles.itemHeader}>
                            <div className={styles.meta}>
                                <span className={styles.date}>
                                    {new Date(note.createdAt).toLocaleDateString(undefined, {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: 'numeric',
                                        minute: 'numeric'
                                    })}
                                </span>
                                {note.status && note.status !== 'Normal' && (
                                    <span className={cx(
                                        styles.statusDot,
                                        note.status === 'Error' && styles.statusError,
                                        note.status === 'Pending' && styles.statusPending,
                                        note.status === 'Canceled' && styles.statusCanceled,
                                        note.status === 'Reviewing' && styles.statusReviewing
                                    )} />
                                )}
                                {note.pinned && <Pin size={12} style={{ color: '#facc15' }} />}
                            </div>

                            <button
                                className={styles.deleteButton}
                                onClick={(e) => onDeleteNote(note.id, e)}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <p className={styles.content}>
                            {note.content || "Empty Memory"}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
