import { Children, isValidElement, type ReactNode } from 'react';
import { toRoman } from '@/lib/content/slugify-vi';

interface PracticeStepsProps {
  children?: ReactNode;
}

/**
 * Lộ trình 5 bước thực hành (trình tự thật): trình bày dạng mục lục bước
 * không đóng hộp nặng, dùng số La Mã serif cỡ lớn bên trái cùng đường kẻ mảnh.
 */
export function PracticeSteps({ children }: PracticeStepsProps) {
  const items: ReactNode[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement<{ children?: ReactNode }>(child) && child.type === 'ol') {
      Children.forEach(child.props.children, (li) => {
        if (isValidElement<{ children?: ReactNode }>(li) && li.type === 'li') {
          items.push(li.props.children);
        }
      });
    }
  });

  if (items.length === 0) {
    return <div className="my-6">{children}</div>;
  }

  return (
    <div className="my-9 clear-both border-y border-rule-strong py-6">
      <p className="font-serif mb-5 text-base font-medium italic text-crimson sm:text-lg">
        Năm bước tinh giản đời sống cầu nguyện
      </p>
      <ol className="m-0 list-none divide-y divide-rule p-0">
        {items.map((content, idx) => (
          <li
            key={idx}
            className="practice-step-item grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-4 py-4 first:pt-0 last:pb-0 sm:grid-cols-[2.75rem_minmax(0,1fr)]"
          >
            <span
              aria-hidden="true"
              className="font-display text-2xl font-semibold text-crimson/90"
            >
              {toRoman(idx + 1)}.
            </span>
            <div className="min-w-0 [&>p]:mb-0">{content}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
