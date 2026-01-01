import { openDB, type DBSchema } from 'idb';
import type { Note } from '../types/note';

interface MemoryDriftDB extends DBSchema {
    notes: {
        key: string;
        value: Note;
    };
}

const DB_NAME = 'memory-drift-db';
const DB_VERSION = 1;

export async function initDB() {
    return openDB<MemoryDriftDB>(DB_NAME, DB_VERSION, {
        upgrade(db) {
            if (!db.objectStoreNames.contains('notes')) {
                db.createObjectStore('notes', { keyPath: 'id' });
            }
        },
    });
}
