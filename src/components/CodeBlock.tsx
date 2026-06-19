interface CodeBlockProps {
  code: string;
  language?: string;
}

/**
 * A lightweight, dependency-free code panel. We avoid a full syntax-highlight
 * library to keep the bundle small; the monospace styling and language label
 * are enough for short certification snippets.
 */
export function CodeBlock({ code, language }: CodeBlockProps) {
  return (
    <figure className="code-block">
      {language && <figcaption className="code-block__lang">{language}</figcaption>}
      <pre className="code-block__pre">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
