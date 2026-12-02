import { useTranslation } from 'react-i18next'

export default function App() {
  const { t } = useTranslation()
  const plans = ['free', 'pro', 'business']
  return (
    <div className="page">
      <header className="nav">
        <div className="logo">Northwind</div>
        <nav className="links">
          <a>{t('nav.product')}</a><a>{t('nav.pricing')}</a><a>{t('nav.docs')}</a>
        </nav>
        <div className="actions">
          <button className="btn ghost nav-btn">{t('nav.signIn')}</button>
          <button className="btn primary nav-btn">{t('nav.startFree')}</button>
        </div>
      </header>

      <section className="hero">
        <span className="badge">{t('hero.badge')}</span>
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.subtitle')}</p>
        <div className="cta-row">
          <button className="btn primary cta">{t('hero.cta')}</button>
          <button className="btn ghost cta">{t('hero.secondary')}</button>
        </div>
        <div className="stats">
          <div><b>12k</b><span>{t('stats.teams')}</span></div>
          <div><b>99.9%</b><span>{t('stats.uptime')}</span></div>
          <div><b>24/7</b><span>{t('stats.support')}</span></div>
        </div>
      </section>

      <section className="pricing">
        <h2>{t('plans.title')}</h2>
        <div className="cards">
          {plans.map((p) => (
            <div className="card" key={p}>
              <h3>{t(`plans.${p}.name`)}</h3>
              <div className="price">{t(`plans.${p}.price`)}</div>
              <p>{t(`plans.${p}.desc`)}</p>
              <button className="btn primary plan-btn">{t(`plans.${p}.button`)}</button>
            </div>
          ))}
        </div>
      </section>

      <section className="signup">
        <label>{t('form.email')}</label>
        <input placeholder="name@company.com" />
        <label className="check"><input type="checkbox" defaultChecked /> <span>{t('form.subscribe')}</span></label>
        <div className="form-actions">
          <button className="btn ghost small-btn">{t('form.cancel')}</button>
          <button className="btn primary small-btn">{t('form.save')}</button>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 Northwind. {t('footer.rights')}</span>
        <span className="flinks"><a>{t('footer.privacy')}</a><a>{t('footer.terms')}</a></span>
      </footer>
    </div>
  )
}
