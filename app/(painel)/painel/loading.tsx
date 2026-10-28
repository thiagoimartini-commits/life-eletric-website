import s from './loading.module.css'
// Still grey blocks at the card radius while the server queries run.
export default function Loading() {
  return (
    <div className={s.skeleton} aria-busy="true" aria-label="Carregando">
      <span className={s.skeleton__title} />
      <div className={s.skeleton__row}>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={s.skeleton__kpi} />
        ))}
      </div>
      <span className={s.skeleton__panel} />
    </div>
  )
}
