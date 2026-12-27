import { GLOSSARY_BY_ID } from '@/lib/glossary';

interface SidenoteProps {
  termId: string;
}

/**
 * Ghi chú lề kiểu Tufte CSS (chỉ dùng phần tử inline `<span>` để hợp chuẩn HTML5 khi nằm trong `<p>`).
 * Hiển thị trên cột phải ở viewport xl (>= 1280px).
 */
export function Sidenote({ termId }: SidenoteProps) {
  const entry = GLOSSARY_BY_ID[termId];
  if (!entry) return null;

  return (
    <span role="note" className="sidenote">
      <span className="sidenote-title">{entry.label}</span>
      <span className="sidenote-kicker">{entry.kicker}</span>
      <span className="sidenote-body">
        {entry.note}{' '}
        <span className="text-crimson/80">
          {entry.cite.map((n) => `[${n}]`).join('')}
        </span>
      </span>
    </span>
  );
}
