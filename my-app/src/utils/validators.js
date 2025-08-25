export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateShortcode = (shortcode) => {
  return /^[a-zA-Z0-9]{3,10}$/.test(shortcode);
};
