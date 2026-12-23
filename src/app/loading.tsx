export default function HomeLoading() {
  return (
    <div className="site page-skeleton" role="status" aria-live="polite">
      <div className="page-skeleton__top">
        <span className="skeleton page-skeleton__brand" />
        <div className="page-skeleton__nav">
          {Array.from({ length: 6 }, (_, index) => (
            <span className="skeleton page-skeleton__navitem" key={index} />
          ))}
        </div>
        <span className="skeleton page-skeleton__pill" />
      </div>

      <div className="container page-skeleton__hero">
        <div className="page-skeleton__copy">
          <span className="skeleton page-skeleton__eyebrow" />
          <span className="skeleton page-skeleton__title" />
          <span className="skeleton page-skeleton__title page-skeleton__title--short" />
          <span className="skeleton page-skeleton__title page-skeleton__title--shorter" />
          <span className="skeleton page-skeleton__line" />
          <span className="skeleton page-skeleton__line page-skeleton__line--short" />
          <div className="page-skeleton__actions">
            <span className="skeleton page-skeleton__btn" />
            <span className="skeleton page-skeleton__btn" />
          </div>
        </div>

        <div className="page-skeleton__panel">
          <span className="skeleton page-skeleton__panelblock" />
          <span className="skeleton page-skeleton__chip" />
          <span className="skeleton page-skeleton__uptime" />
        </div>
      </div>

      <div className="container page-skeleton__bar">
        {Array.from({ length: 4 }, (_, index) => (
          <div className="page-skeleton__cell" key={index}>
            <span className="skeleton page-skeleton__k" />
            <span className="skeleton page-skeleton__v" />
          </div>
        ))}
      </div>

      <span className="sr-only">Memuat halaman…</span>
    </div>
  );
}
