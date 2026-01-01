import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import { StatusSelect, type NoteStatus } from './StatusSelect';
import styles from './NoteEditor.module.css';

interface NoteEditorProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (content: string, status: NoteStatus) => void;
    onDelete?: () => void;
    initialContent?: string;
    initialStatus?: NoteStatus;
    noteId?: string;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
    isOpen,
    onClose,
    onSave,
    onDelete,
    initialContent = '',
    initialStatus = 'Normal',
    noteId
}) => {
    const [content, setContent] = useState(initialContent);
    const [status, setStatus] = useState<NoteStatus>(initialStatus);

    useEffect(() => {
        if (isOpen) {
            // eslint-disable-next-line
            setContent(initialContent);
            setStatus(initialStatus || 'Normal');
        }
    }, [isOpen, initialContent, initialStatus]);

    const handleSave = () => {
        onSave(content, status);
        setContent('');
        setStatus('Normal');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className={styles.backdrop}
                    />

                    {/* Drawer/Modal */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className={styles.modal}
                    >
                        {/* Handle bar */}
                        <div className={styles.handleContainer}>
                            <div className={styles.handle} />
                        </div>

                        {/* Toolbar */}
                        <div className={styles.toolbar}>
                            <button onClick={onClose} className={styles.closeButton}>
                                <X size={24} />
                            </button>

                            <div className={styles.titleContainer}>
                                <span className={styles.title}>{noteId ? 'Edit Memory' : 'New Memory'}</span>
                                <StatusSelect value={status} onChange={setStatus} />
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {noteId && onDelete && (
                                    <button
                                        onClick={onDelete}
                                        className={styles.closeButton}
                                        title="Delete Memory"
                                        style={{ color: '#ef4444' }}
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                )}
                                <button onClick={handleSave} className={styles.saveButton}>
                                    Save
                                </button>
                            </div>
                        </div>

                        {/* Text Area */}
                        <div className={styles.editorContainer}>
                            {content === '' && (
                                <div className={styles.placeholder}>
                                    What's floating in your mind?
                                </div>
                            )}
                            <textarea
                                autoFocus
                                className={styles.textarea}
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                            />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
