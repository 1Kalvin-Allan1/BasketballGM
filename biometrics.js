// biometrics.js

// Realistic NBA Height (in inches) & Base Weight ranges by Position
export const POSITION_BIOMETRICS = {
    PG: { minInches: 71, maxInches: 77, minWeight: 175, maxWeight: 215 }, // 5'11" - 6'5"
    SG: { minInches: 74, maxInches: 80, minWeight: 190, maxWeight: 230 }, // 6'2"  - 6'8"
    SF: { minInches: 78, maxInches: 82, minWeight: 210, maxWeight: 245 }, // 6'6"  - 6'10"
    PF: { minInches: 80, maxInches: 84, minWeight: 225, maxWeight: 260 }, // 6'8"  - 7'0"
    C:  { minInches: 82, maxInches: 87, minWeight: 240, maxWeight: 285 }  // 6'10" - 7'3"
};

/**
 * Helper function for random integer generation (inclusive)
 */
export function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Converts inches to standard feet & inches format (e.g., 78 -> "6'6\"")
 */
export function formatHeight(inches) {
    const feet = Math.floor(inches / 12);
    const remainderInches = inches % 12;
    return `${feet}'${remainderInches}"`;
}

/**
 * Generates height and weight correlated to player position
 * @param {string} primaryPosition - 'PG', 'SG', 'SF', 'PF', or 'C'
 * @returns {object} Biometric profile with raw numbers and display strings
 */
export function generateBiometrics(primaryPosition) {
    const config = POSITION_BIOMETRICS[primaryPosition] || POSITION_BIOMETRICS.SF;
    
    // 1. Generate Height in Inches
    const heightInches = getRandomInt(config.minInches, config.maxInches);
    
    // 2. Correlate Weight to Height within Position Range
    const heightRatio = (heightInches - config.minInches) / (config.maxInches - config.minInches || 1);
    const baseWeight = config.minWeight + Math.round(heightRatio * (config.maxWeight - config.minWeight));
    
    // 3. Add small random variance (+/- 6 lbs) for slim/bulky builds
    const weightLbs = baseWeight + getRandomInt(-6, 6);

    return {
        heightInches,
        heightFormatted: formatHeight(heightInches),
        weightLbs,
        weightFormatted: `${weightLbs} lbs`
    };
}