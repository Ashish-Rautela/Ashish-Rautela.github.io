export const asset = (path) =>
  `${import.meta.env.BASE_URL}${encodeURI(path.replace(/^\.?\//, ""))}`;
