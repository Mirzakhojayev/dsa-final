const EXCERPT_LENGTH = 200;

// First paragraph of a text as plain text (no `backticks`, no "## "), cut to `length`.
const toExcerpt = (text, length = EXCERPT_LENGTH) => {
  const paragraph =
    text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !p.startsWith("## ")) ?? "";
  const plain = paragraph.replace(/`/g, "");
  return plain.length > length ? `${plain.slice(0, length).trimEnd()}...` : plain;
};

module.exports = { toExcerpt };
