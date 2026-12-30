import './TerminalHeading.css';

interface TerminalHeadingProps {
  /** Texto tras el prompt, p. ej. "cat ~/proyectos.md" */
  command: string;
  /** Color de acento — el mismo que ya usaba cada `__label` de sección */
  accent?: 'primary' | 'secondary' | 'tertiary';
}

/**
 * Encabezado de sección al estilo terminal ("$ cat ~/archivo.md"), la capa
 * de personalidad tomada de andrewvu.me. Sustituye a las cinco clases
 * `__label` casi idénticas que tenía cada sección (Portafolio, Qué hago,
 * Trayectoria, Clientes, Contáctame) por un único componente consolidado.
 */
export default function TerminalHeading({ command, accent = 'primary' }: TerminalHeadingProps) {
  return (
    <div className={`terminal-heading terminal-heading--${accent}`}>
      <span className="terminal-heading__prompt" aria-hidden="true">$</span>
      <span className="terminal-heading__command">{command}</span>
      <span className="terminal-heading__cursor" aria-hidden="true" />
    </div>
  );
}
