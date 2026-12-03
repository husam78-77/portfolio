interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  glyph: string;
  coordinate: string;
  pieceName: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  glyph,
  coordinate,
  pieceName,
}: PageHeaderProps) {
  return (
    <section className="page-header">
      <div className="container">
        <div className="page-header__top">
          <span className="eyebrow">{eyebrow}</span>
          <span className="page-header__badge">
            <span className="page-header__badge-glyph" aria-hidden="true">
              {glyph}
            </span>
            <span>
              {coordinate} · {pieceName}
            </span>
          </span>
        </div>

        <h1 className="serif-title page-header__title">{title}</h1>
        <p className="body-lead page-header__subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
