export const GRAVITY_CONSTANTS = {
    FRESH_THRESHOLD: 1000 * 60 * 60 * 24, // 1 day
    OLD_THRESHOLD: 1000 * 60 * 60 * 24 * 7, // 7 days
    MAX_DOWN_FORCE: 0.00005, // Extremely subtle sink
    MAX_UP_FORCE: -0.00005, // Extremely subtle float
};

// Returns a force multiplier between -1 (float) and 1 (sink)
// or directly a force vector y-component.
export function calculateGravityForce(lastOpenedAt: number): number {
    const now = Date.now();
    const age = now - lastOpenedAt;

    // Linear or exponential decay?
    // Let's go simple:
    // Age 0 -> Force = MAX_DOWN_FORCE
    // Age 7 days -> Force = MAX_UP_FORCE

    // Normalizing age to 0-1 range based on OLD_THRESHOLD
    // but we want a smooth transition.

    if (age < 0) return GRAVITY_CONSTANTS.MAX_DOWN_FORCE; // Future?

    const t = Math.min(age / GRAVITY_CONSTANTS.OLD_THRESHOLD, 1);

    // Linear interpolation
    // f(0) = DOWN
    // f(1) = UP
    const force = GRAVITY_CONSTANTS.MAX_DOWN_FORCE * (1 - t) + GRAVITY_CONSTANTS.MAX_UP_FORCE * t;

    return force;
}
