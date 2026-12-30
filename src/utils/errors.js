export function friendlyError(message, field = null, code = null) {
  const error = new Error(message);
  error.isFriendly = true;
  error.field = field;
  error.code = code;
  return error;
}

export function toFriendlyError(error) {
  if (error.isFriendly) {
    return { message: error.message, field: error.field, code: error.code };
  }
  return { message: 'Something went wrong. Please try again.', field: null, code: null };
}
