import React, { useEffect, useRef, useState } from 'react';
import { physicsEngine } from '../physics/engine';
import { notesStore } from '../store/notesStore';
import type { Note } from '../types/note';
import { NoteCard } from './NoteCard';
import Matter from 'matter-js';

export const PhysicsScene: React.FC = () => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const [notes, setNotes] = useState<Note[]>([]);
    const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
    const bodiesRef = useRef<Map<string, Matter.Body>>(new Map());

    // Load initial notes
    useEffect(() => {
        notesStore.getAll().then(setNotes);
    }, []);

    // Initialize engine and sync
    useEffect(() => {
        if (!sceneRef.current) return;

        physicsEngine.start(sceneRef.current);

        // Render loop to sync DOM
        let animationFrameId: number;

        const renderLoop = () => {
            bodiesRef.current.forEach((body, id) => {
                const div = cardRefs.current.get(id);
                if (div) {
                    const { x, y } = body.position;
                    const rotation = body.angle;
                    // Apply transform
                    div.style.transform = `translate(${x - 100}px, ${y - 75}px) rotate(${rotation}rad)`;
                }
            });
            animationFrameId = requestAnimationFrame(renderLoop);
        };
        renderLoop();

        return () => {
            physicsEngine.stop();
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    // Sync notes to physics bodies
    useEffect(() => {
        notes.forEach(note => {
            if (!bodiesRef.current.has(note.id)) {
                const body = physicsEngine.addNote(note);
                bodiesRef.current.set(note.id, body);
            }
        });
    }, [notes]);

    const handleDrag = (id: string, deltaX: number, deltaY: number, first: boolean, last: boolean) => {
        const body = bodiesRef.current.get(id);
        if (!body) return;

        if (first) {
            Matter.Body.setStatic(body, true);
        }

        if (!last) {
            Matter.Body.translate(body, { x: deltaX, y: deltaY });
        } else {
            Matter.Body.setStatic(body, false);
        }
    };



    return (
        <div ref={sceneRef} style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', background: 'transparent' }}>
            {/* FAB is in AppShell, but we have a debug button inside PhysicsScene? 
                Ah, I should remove the debug button since we have FAB now. 
                Wait, the FAB triggers AppShell state, but PhysicsScene has handleCreate.
                Use FAB from AppShell to create notes? 
                Actually AppShell recreates the note via store and reloads page for now. 
                So I can remove the button here. 
            */}

            {notes.map(note => (
                <NoteCard
                    key={note.id}
                    note={note}
                    ref={(el) => {
                        if (el) cardRefs.current.set(note.id, el);
                        else cardRefs.current.delete(note.id);
                    }}
                    onOpen={(n) => console.log('Open', n)}
                    onDrag={handleDrag}
                />
            ))}
        </div>
    );
};
