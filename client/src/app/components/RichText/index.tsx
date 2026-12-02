import React from "react";

// Renders `backtick` spans as <code>. Odd-indexed parts of the split are inside backticks.
export const renderInline = (text: string) =>
  text.split("`").map((part, idx) =>
    idx % 2 === 1 ? (
      <code
        key={idx}
        className='bg-[#3a3a3a] text-[#e6e6e6] px-1 py-0.5 rounded font-mono text-[13px]'>
        {part}
      </code>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );

/**
 * Minimal text format used by problem descriptions and editorials.
 * Blocks are separated by a blank line:
 *   "## Title"     -> heading
 *   "- item" lines -> bullet list (every line of the block starts with "- ")
 *   anything else  -> paragraph
 * Inline `backticks` become <code> everywhere.
 */
const RichText = ({text}: {text: string}) => {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className='text-white text-sm'>
      {blocks.map((block, idx) => {
        if (block.startsWith("## ")) {
          return (
            <h3
              key={idx}
              className='mt-5 mb-1 text-base font-semibold text-white'>
              {renderInline(block.slice(3))}
            </h3>
          );
        }

        const lines = block.split("\n");
        if (lines.every((line) => line.trimStart().startsWith("- "))) {
          return (
            <ul
              key={idx}
              className='mt-2 ml-5 list-disc space-y-1 leading-relaxed text-[#e6e6e6]'>
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.trimStart().slice(2))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={idx}
            className='mt-3 leading-relaxed'>
            {renderInline(lines.join(" "))}
          </p>
        );
      })}
    </div>
  );
};

export default RichText;
