export const getBackground = (hobby: string) => {
  return (
    "backgrounds/" +
    hobby
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-") +
    ".jpg"
  );
};