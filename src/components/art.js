// Looks up a picture in src/assets/art by its file name, without the ending.
const files = import.meta.glob("../assets/art/*.{svg,webp,png}", {
  eager: true,
  import: "default",
});

const art = {};
for (const [path, url] of Object.entries(files)) {
  art[path.split("/").pop().replace(/\.\w+$/, "")] = url;
}

export default art;
