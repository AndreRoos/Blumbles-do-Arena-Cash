import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-brand">
            <p className="site-wordmark">Arena Cash</p>
            <p className="site-tagline">Plano Free · primeiros 30 dias</p>
          </div>
          <nav className="nav" aria-label="Protótipo">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              Início
            </NavLink>
            <NavLink
              to="/verificacao"
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              Verificação
            </NavLink>
            <NavLink
              to="/pagamento"
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              Pagamento
            </NavLink>
            <NavLink
              to="/aplicacao"
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              Aplicação
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <h3>Reference</h3>
        <ul>
          <li>
            PRD (repo):{' '}
            <code>repos/cursor-para-pms/case arenacash/create-prd.md</code>
          </li>
          <li>Static React prototype — no backend or real user data.</li>
        </ul>
      </footer>
    </>
  );
}
