import React, { forwardRef } from 'react';
import type { Note } from '../types/note';
import { useDrag } from '@use-gesture/react';
import { Pin } from 'lucide-react';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import styles from './NoteCard.module.css';

// Simple class merger
function cx(...args: (string | undefined | null | false)[]) {
    return args.filter(Boolean).join(' ');
}

interface NoteCardProps {
    note: Note;
    onOpen: (note: Note) => void;
    onDrag?: (id: string, deltaX: number, deltaY: number, first: boolean, last: boolean) => void;
    style?: React.CSSProperties;
    className?: string;
}

export const NoteCard = forwardRef<HTMLDivElement, NoteCardProps>(({ note, onOpen, onDrag, style, className }, ref) => {
    const bind = useDrag(({ delta: [dx, dy], first, last }) => {
        if (first) {
            Haptics.impact({ style: ImpactStyle.Light });
        }
        if (onDrag) onDrag(note.id, dx, dy, first, last);
        if (last) {
            Haptics.impact({ style: ImpactStyle.Medium });
        }
    }, {
        from: () => [0, 0],
        filterTaps: true,
        pointer: { touch: true }
    });

    return (
        <div
            ref={ref}
            // @ts-ignore
            {...bind()}
            className={cx(
                styles.card,
                note.pinned && styles.pinned,
                className
            )}
            style={style}
            onDoubleClick={() => {
                Haptics.impact({ style: ImpactStyle.Heavy });
                onOpen(note);
            }}
        >
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <span className={styles.date}>
                        {new Date(note.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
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
                </div>
                {note.pinned && <Pin size={12} className={styles.pinIcon} />}
            </div>
            <p className={styles.content}>
                {note.content || "Empty Memory"}
            </p>
        </div>
    );
});
