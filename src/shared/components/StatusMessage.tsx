interface StatusMessageProps {
  variant: 'loading' | 'error' | 'empty';
  message: string;
  onRetry?: () => void;
}

export default function StatusMessage({ variant, message, onRetry }: StatusMessageProps) {
  return (
    <div
      className={`status status--${variant}`}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <p className="status__text">{message}</p>
      {variant === 'error' && onRetry && (
        <button className="status__retry" type="button" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}