// formatters.js

/**
 * Converts a raw number into a formatted currency string (e.g., 108650 -> ₨ 108.7K)
 * @param {number} value - The raw number from the database
 * @returns {string} Formatted string
 */
function formatCurrency(value) {
    if (value >= 1000000) {
        return `₨ ${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
        return `₨ ${(value / 1000).toFixed(1)}K`;
    }
    return `₨ ${value.toLocaleString()}`;
}