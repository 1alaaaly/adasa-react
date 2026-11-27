import { NavLink, Link, useNavigate } from 'react-router-dom';
import Icon from './Icons.jsx';
import Logo from './Logo.jsx';

export default function Header() {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <Logo />
          <span>
            <strong>عدسة</strong>
            <small>عالم التصوير الفوتوغرافي</small>
          </span>
        </Link>

        <nav className="nav-pill" aria-label="التنقل الرئيسي">
          <NavLink to="/" end>الرئيسية</NavLink>
          <NavLink to="/blog">المدونة</NavLink>
          <NavLink to="/about">من نحن</NavLink>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="بحث" onClick={() => navigate('/blog')}>
            <Icon name="search" />
          </button>
          <Link to="/blog" className="btn btn-primary">ابدأ القراءة</Link>
        </div>
      </div>
    </header>
  );
}
