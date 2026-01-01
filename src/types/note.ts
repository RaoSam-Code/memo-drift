export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: number;
    lastOpenedAt: number;
    // Physics properties synced from engine
    x?: number;
    y?: number;
    rotation?: number;
    // Metadata
    pinned: boolean;
    archived: boolean;
    status?: 'Normal' | 'Error' | 'Pending' | 'Canceled' | 'Reviewing';
    // Derived physics
    mass?: number;
}
