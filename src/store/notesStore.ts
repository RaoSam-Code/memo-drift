import { initDB } from './db';
import type { Note } from '../types/note';


// Simple ID generator if crypto is not fine (but it is in modern browsers)
const generateId = () => crypto.randomUUID();

export const notesStore = {
    async getAll(): Promise<Note[]> {
        const db = await initDB();
        return db.getAll('notes');
    },

    async get(id: string): Promise<Note | undefined> {
        const db = await initDB();
        return db.get('notes', id);
    },

    async create(content: string, status: Note['status'] = 'Normal'): Promise<Note> {
        const db = await initDB();
        const now = Date.now();
        const note: Note = {
            id: generateId(),
            title: '', // Derived from content or similar
            content,
            createdAt: now,
            lastOpenedAt: now,
            pinned: false,
            archived: false,
            status,
            x: Math.random() * (window.innerWidth - 200) + 100, // Initial random pos
            y: Math.random() * (window.innerHeight - 200) + 100,
        };
        await db.put('notes', note);
        return note;
    },

    async update(note: Note): Promise<void> {
        const db = await initDB();
        await db.put('notes', note);
    },

    async delete(id: string): Promise<void> {
        const db = await initDB();
        await db.delete('notes', id);
    },

    async updatePosition(id: string, x: number, y: number, rotation: number): Promise<void> {
        // Optimized for frequent updates? 
        // Maybe we don't save position to DB on every frame, only on settlement or unload.
        // For now, we expose it, but caller should debounce.
        const db = await initDB();
        const note = await db.get('notes', id);
        if (note) {
            note.x = x;
            note.y = y;
            note.rotation = rotation;
            await db.put('notes', note);
        }
    }
};
