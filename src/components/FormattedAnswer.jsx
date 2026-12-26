import React, { useMemo } from 'react';

function renderInline(text, keyPrefix = 'i') {
  if (text === null || text === undefined) return null;
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-${idx}`} className="font-bold" style={{ color: 'var(--text-main)' }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>;
  });
}

function isTableSeparator(line) {
  return line.includes('|') && line.includes('-') && /^[\s|:-]+$/.test(line);
}

function splitTableRow(line) {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|')) row = row.slice(0, -1);
  return row.split('|').map((cell) => cell.trim());
}

function parseAnswer(content) {
  const lines = String(content || '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let paragraph = [];
  let list = null;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    // Fenced code / diagram blocks
    if (line.startsWith('```')) {
      flushParagraph();
      flushList();
      const preLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        preLines.push(lines[i]);
        i += 1;
      }
      blocks.push({ type: 'pre', text: preLines.join('\n') });
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h4', text: line.slice(4).trim() });
      continue;
    }
    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h3', text: line.slice(3).trim() });
      continue;
    }
    if (line.startsWith('# ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h2', text: line.slice(2).trim() });
      continue;
    }

    // Markdown tables
    if (
      line.startsWith('|') &&
      i + 1 < lines.length &&
      lines[i + 1].includes('|') &&
      isTableSeparator(lines[i + 1].trim())
    ) {
      flushParagraph();
      flushList();
      const tableLines = [line];
      i += 1;
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      i -= 1;
      const rows = tableLines.map(splitTableRow);
      const header = rows[0] || [];
      const body = rows.length > 1 ? rows.slice(2) : [];
      blocks.push({ type: 'table', header, body });
      continue;
    }

    // Bullet lists
    const bulletMatch = line.match(/^[-•]\s+(.*)$/);
    if (bulletMatch) {
      flushParagraph();
      if (!list || list.type !== 'ul') {
        flushList();
        list = { type: 'ul', items: [] };
      }
      list.items.push(bulletMatch[1]);
      continue;
    }

    // Numbered lists
    const numberMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (numberMatch) {
      flushParagraph();
      if (!list || list.type !== 'ol') {
        flushList();
        list = { type: 'ol', start: Number(numberMatch[1]), items: [] };
      }
      list.items.push(numberMatch[2]);
      continue;
    }

    // Regular paragraph text
    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return blocks;
}

export default function FormattedAnswer({ content, className = '' }) {
  const blocks = useMemo(() => parseAnswer(content), [content]);

  if (!blocks.length) return null;

  return (
    <div
      className={`space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm md:text-[15px] leading-relaxed break-words ${className}`}
      style={{ color: 'var(--text-main)' }}
    >
      {blocks.map((block, bIdx) => {
        const key = `b-${bIdx}`;

        if (block.type === 'h2') {
          return (
            <h2 key={key} className="text-base sm:text-lg md:text-xl font-extrabold leading-snug pt-2 first:pt-0" style={{ color: 'var(--text-main)' }}>
              {renderInline(block.text, key)}
            </h2>
          );
        }

        if (block.type === 'h3') {
          return (
            <h3
              key={key}
              className="text-sm sm:text-base md:text-lg font-extrabold leading-snug pt-2.5 first:pt-0 pl-2.5 border-l-4"
              style={{ color: 'var(--text-main)', borderColor: 'var(--primary-500)' }}
            >
              {renderInline(block.text, key)}
            </h3>
          );
        }

        if (block.type === 'h4') {
          return (
            <h4 key={key} className="text-xs sm:text-sm md:text-[15px] font-bold leading-snug pt-1.5" style={{ color: 'var(--text-accent)' }}>
              {renderInline(block.text, key)}
            </h4>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={key} className="leading-relaxed" style={{ color: 'var(--text-main)' }}>
              {renderInline(block.text, key)}
            </p>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={key} className="space-y-1.5 sm:space-y-2">
              {block.items.map((item, iIdx) => (
                <li key={`${key}-li-${iIdx}`} className="flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 mt-[7px] sm:mt-[8px]"
                    style={{ backgroundColor: 'var(--primary-500)' }}
                  />
                  <span className="flex-1 leading-relaxed">{renderInline(item, `${key}-${iIdx}`)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={key} className="space-y-1.5 sm:space-y-2">
              {block.items.map((item, iIdx) => (
                <li key={`${key}-li-${iIdx}`} className="flex items-start gap-2">
                  <span
                    className="min-w-[20px] h-5 px-1 rounded-md flex items-center justify-center font-mono text-[10px] sm:text-[11px] font-bold shrink-0 mt-0.5 border"
                    style={{
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--text-accent)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    {(block.start || 1) + iIdx}
                  </span>
                  <span className="flex-1 leading-relaxed">{renderInline(item, `${key}-${iIdx}`)}</span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === 'table') {
          return (
            <div
              key={key}
              className="overflow-x-auto rounded-xl border my-1"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <table className="w-full text-left text-[11px] sm:text-xs md:text-[13px] border-collapse min-w-[420px]">
                <thead>
                  <tr>
                    {block.header.map((cell, cIdx) => (
                      <th
                        key={`${key}-h-${cIdx}`}
                        className="p-2 sm:p-2.5 font-bold border-b align-top"
                        style={{
                          backgroundColor: 'var(--primary-light)',
                          color: 'var(--text-main)',
                          borderColor: 'var(--border-color)',
                        }}
                      >
                        {renderInline(cell, `${key}-h-${cIdx}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.body.map((row, rIdx) => (
                    <tr key={`${key}-r-${rIdx}`}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${key}-r-${rIdx}-c-${cIdx}`}
                          className="p-2 sm:p-2.5 border-b align-top leading-relaxed"
                          style={{
                            color: 'var(--text-main)',
                            borderColor: 'var(--border-color)',
                            backgroundColor: rIdx % 2 === 0 ? 'transparent' : 'var(--bg-input)',
                          }}
                        >
                          {renderInline(cell, `${key}-r-${rIdx}-c-${cIdx}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === 'pre') {
          return (
            <pre
              key={key}
              className="text-[10px] sm:text-xs leading-relaxed p-3 sm:p-4 rounded-xl border overflow-x-auto font-mono whitespace-pre"
              style={{
                backgroundColor: 'var(--bg-app)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-main)',
              }}
            >
              {block.text}
            </pre>
          );
        }

        return null;
      })}
    </div>
  );
}
