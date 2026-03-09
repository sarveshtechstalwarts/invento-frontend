/**
 * Standardizes API error message extraction across the application.
 * Prevents redundant fallback logic in UI components and forms.
 *
 * @param {Object} err - The error object returned from RTK Query / Axios / Fetch.
 * @param {string} fallback - A default message to show if extraction fails.
 * @returns {string} The parsed, human-readable error message.
 */
export const extractErrorMessage = (err, fallback = 'An unexpected error occurred. Please try again.') => {
    return (
        err?.data?.message ||
        err?.data?.error ||
        err?.error ||
        err?.message ||
        fallback
    );
};
