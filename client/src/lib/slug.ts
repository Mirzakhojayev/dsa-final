// "Data Structures" -> "data-structures". Used as the section id of each article
// category on /read, so links like /read#data-structures jump to it.
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
