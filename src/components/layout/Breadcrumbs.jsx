import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-neutral-500">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />}
              {isLast ? (
                <span aria-current="page" className="font-medium text-neutral-900">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="transition hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
