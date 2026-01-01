import Matter from 'matter-js';
import { calculateGravityForce } from './gravity';
import type { Note } from '../types/note';

export class PhysicsEngine {
    engine: Matter.Engine;
    runner: Matter.Runner;
    render: Matter.Render | null = null; // Debug renderer

    constructor() {
        this.engine = Matter.Engine.create();
        this.engine.gravity.y = 0; // consistent 0 gravity, we apply custom forces
        this.runner = Matter.Runner.create();
    }

    start(element: HTMLElement) {
        // Optional debug renderer
        /*
        this.render = Matter.Render.create({
          element,
          engine: this.engine,
          options: {
            width: element.clientWidth,
            height: element.clientHeight,
            wireframes: false,
            background: 'transparent'
          }
        });
        Matter.Render.run(this.render);
        */

        Matter.Runner.run(this.runner, this.engine);

        // Add walls
        const width = element.clientWidth;
        const height = element.clientHeight;
        // const wallThickness = 100;

        // We want infinite vertical scrolling? Or fixed bounds?
        // Request: "Notes that are not opened... float upward."
        // They should probably float off screen or stay at a ceiling?
        // Let's add a floor and ceiling for now to contain them.

        const floor = Matter.Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true, label: 'floor' });
        const ceiling = Matter.Bodies.rectangle(width / 2, -50, width, 100, { isStatic: true, label: 'ceiling' }); // Ceiling just above screen
        const leftWall = Matter.Bodies.rectangle(-50, height / 2, 100, height * 10, { isStatic: true, label: 'wall' });
        const rightWall = Matter.Bodies.rectangle(width + 50, height / 2, 100, height * 10, { isStatic: true, label: 'wall' });

        Matter.Composite.add(this.engine.world, [floor, ceiling, leftWall, rightWall]);

        // Update loop for custom gravity and wandering
        Matter.Events.on(this.engine, 'beforeUpdate', () => {
            const bodies = Matter.Composite.allBodies(this.engine.world);
            bodies.forEach(body => {
                if (body.label === 'note' && !body.isStatic) {
                    const noteData = body.plugin.note as Note;

                    // 1. Time-based vertical drift (Micro-gravity)
                    if (noteData && !noteData.pinned) {
                        const forceY = calculateGravityForce(noteData.lastOpenedAt);
                        Matter.Body.applyForce(body, body.position, { x: 0, y: forceY });
                    }

                    // 2. Random Wandering (Brownian motion / Noise)
                    // Apply a tiny random force vector
                    const noiseStrength = 0.0002;
                    const noiseX = (Math.random() - 0.5) * noiseStrength;
                    const noiseY = (Math.random() - 0.5) * noiseStrength;

                    Matter.Body.applyForce(body, body.position, { x: noiseX, y: noiseY });
                }
            });
        });
    }

    addNote(note: Note) {
        const width = 220;
        const height = 160;

        const body = Matter.Bodies.rectangle(
            note.x ?? Math.random() * (window.innerWidth - width) + width / 2,
            note.y ?? Math.random() * (window.innerHeight - height) + height / 2,
            width,
            height,
            {
                label: 'note',
                frictionAir: 0.1, // Viscous "water" feel
                restitution: 0.9, // Bouncy
                friction: 0,
                frictionStatic: 0,
                plugin: { note },
            }
        );
        Matter.Composite.add(this.engine.world, body);
        return body;
    }

    removeNoteBody(id: string) {
        const bodies = Matter.Composite.allBodies(this.engine.world);
        const body = bodies.find(b => (b.plugin.note as Note)?.id === id);
        if (body) {
            Matter.Composite.remove(this.engine.world, body);
        }
    }

    stop() {
        Matter.Runner.stop(this.runner);
        if (this.render) {
            Matter.Render.stop(this.render);
            if (this.render.canvas) this.render.canvas.remove();
        }
        Matter.Engine.clear(this.engine);
    }
}

export const physicsEngine = new PhysicsEngine();
