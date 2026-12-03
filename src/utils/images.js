const images = import.meta.glob(
  "../assets/**/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export const getImage = (name) => {
  const imagePath = `../assets/${name}`;

  return images[imagePath] || "";
};