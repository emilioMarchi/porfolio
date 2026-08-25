// Renderizador de Markdown básico compartido, adaptado al sistema de temas
export function renderMarkdown(markdown: string): string {
  if (!markdown) return '';

  let html = markdown;

  // Sanitizar HTML
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Bloques de código
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre class="p-4 rounded-xl overflow-x-auto my-6 font-mono text-xs border" style="background:var(--bg-secondary);border-color:var(--border);color:var(--text-secondary)"><code class="language-${lang}">${code}</code></pre>`;
  });

  // Títulos
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-base font-bold mt-6 mb-2" style="color:var(--text-primary)">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold mt-8 mb-3 pb-2 border-b" style="color:var(--text-primary);border-color:var(--border)">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-xl font-extrabold mt-10 mb-4" style="color:var(--text-primary)">$1</h1>');

  // Listas
  html = html.replace(/^\s*-\s+(.*$)/gim, '<li class="ml-4 list-disc mb-1" style="color:var(--text-secondary)">$1</li>');
  html = html.replace(/^\s*\*\s+(.*$)/gim, '<li class="ml-4 list-disc mb-1" style="color:var(--text-secondary)">$1</li>');
  html = html.replace(/^\s*\d+\.\s+(.*$)/gim, '<li class="ml-4 list-decimal mb-1" style="color:var(--text-secondary)">$1</li>');

  // Enlaces
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="font-medium hover:underline" style="color:var(--accent)">$1</a>');

  // Negrita e Itálica
  html = html.replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([\s\S]*?)\*/g, '<em>$1</em>');

  // Código en línea
  html = html.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded font-mono text-xs border" style="background:var(--bg-secondary);border-color:var(--border);color:var(--accent)">$1</code>');

  // Párrafos
  const paragraphs = html.split(/\n\n+/);
  html = paragraphs
    .map((p) => {
      const trimmed = p.trim();
      if (!trimmed) return '';
      if (
        trimmed.startsWith('<h') ||
        trimmed.startsWith('<pre') ||
        trimmed.startsWith('<li') ||
        trimmed.startsWith('<ul') ||
        trimmed.startsWith('<ol')
      ) {
        return trimmed;
      }
      return `<p class="leading-relaxed mb-4" style="color:var(--text-secondary)">${trimmed.replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');

  return html;
}

// Estima el tiempo de lectura en minutos
export function readingTime(content: string): string {
  const words = content.split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min`;
}
