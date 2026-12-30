export function toFriendlyError(error) {
  if (error.isFriendly) {
    return { message: error.message, field: error.field, code: error.code };
  }
  return { message: 'Something went wrong. Please try again.', field: null, code: null };
}
