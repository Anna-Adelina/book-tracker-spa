import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { getErrorMessage } from '../../../shared/api/errorMessage';
import StatusMessage from '../../../shared/components/StatusMessage';
import { useRateMovie } from '../hooks/useRateMovie';
import { ratingSchema, type RatingFormValues } from '../schema/ratingSchema';
import { useRatingsStore } from '../store/ratingsStore';

const SCORES = Array.from({ length: 10 }, (_, i) => i + 1);

export default function RatingForm({ movieId }: { movieId: number }) {
  const saved = useRatingsStore((s) => s.ratings[movieId]);
  const mutation = useRateMovie();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RatingFormValues>({
    resolver: zodResolver(ratingSchema),
    defaultValues: {
      score: saved ? String(saved.score) : '',
      comment: saved?.comment ?? '',
    },
  });
  const comment = useWatch({ control, name: 'comment' });

  function onSubmit(values: RatingFormValues) {
    mutation.mutate({ movieId, score: Number(values.score), comment: values.comment });
  }

  function retry() {
    if (mutation.variables) mutation.mutate(mutation.variables);
  }

  return (
    <form className="rating-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="rating-form__title">Моя оцінка</h2>

      <label className="rating-form__field">
        <span>Оцінка (1–10)</span>
        <select
          className="rating-form__control"
          aria-invalid={errors.score ? 'true' : 'false'}
          {...register('score')}
        >
          <option value="">Оберіть…</option>
          {SCORES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      {errors.score && (
        <p className="rating-form__error" role="alert">
          {errors.score.message}
        </p>
      )}

      <label className="rating-form__field">
        <span>Коментар (необов'язково)</span>
        <textarea
          className="rating-form__control"
          rows={3}
          aria-invalid={errors.comment ? 'true' : 'false'}
          {...register('comment')}
        />
        <span className="rating-form__counter">{comment.length} / 500</span>
      </label>
      {errors.comment && (
        <p className="rating-form__error" role="alert">
          {errors.comment.message}
        </p>
      )}

      <button
        className="rating-form__submit"
        type="submit"
        disabled={mutation.isPending}
        aria-busy={mutation.isPending}
      >
        {mutation.isPending ? 'Зберігаємо…' : saved ? 'Оновити оцінку' : 'Оцінити'}
      </button>

      {mutation.isError && (
        <StatusMessage variant="error" message={getErrorMessage(mutation.error)} onRetry={retry} />
      )}
      {mutation.isSuccess && (
        <p className="rating-form__success" role="status">
          Оцінку збережено ✓
        </p>
      )}
    </form>
  );
}