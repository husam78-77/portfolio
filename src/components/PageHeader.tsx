interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  badgeLabel,
}: PageHeaderProps) {
  return (
    <section className="page-header">
      <div className="container">
        <div className="page-header__top">
          <span className="eyebrow">{eyebrow}</span>
          <span className="page-header__badge">
            <span>{badgeLabel}</span>
          </span>
        </div>

        <h1 className="serif-title page-header__title">{title}</h1>
        <p className="body-lead page-header__subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
