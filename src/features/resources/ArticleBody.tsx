import type { PostBlock } from '@/data/posts';

interface ArticleBodyProps {
  blocks: PostBlock[];
}

export function ArticleBody({ blocks }: ArticleBodyProps) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.type === 'h2') {
          return (
            <h2 key={index} className="pt-4 text-xl font-bold tracking-tight text-slate-900">
              {block.text}
            </h2>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'code') {
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-200"
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        return (
          <p key={index} className="text-sm leading-relaxed text-slate-700 sm:text-base">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
