interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  disabled?: boolean;
}

export default function Pagination({
  page,
  totalPages,
  onChange,
  disabled = false,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Пагінація">
      <button
        className="pagination__btn"
        type="button"
        disabled={disabled || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Назад
      </button>
      <span className="pagination__info">
        Сторінка {page} з {totalPages}
      </span>
      <button
        className="pagination__btn"
        type="button"
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Далі →
      </button>
    </nav>
  );
}