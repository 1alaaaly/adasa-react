import { Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import { categories } from '../data.js';
import { useSubscribe } from './Newsletter.jsx';

export default function Footer() {
  const { email, setEmail, done, submit } = useSubscribe();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col about-col">
          <Link to="/" className="footer-brand">
            <span className="brand-mark">ع</span>
            <strong>عدسة</strong>
          </Link>
          <p>مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
          <div className="socials">
            {['x', 'github', 'linkedin', 'youtube'].map((n) => (
              <a key={n} href="#" className="social" aria-label={n}><Icon name={n} /></a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4><i />استكشف</h4>
          <Link to="/">الرئيسية</Link>
          <Link to="/blog">المدونة</Link>
          <Link to="/about">من نحن</Link>
        </div>

        <div className="footer-col">
          <h4><i />التصنيفات</h4>
          {categories.slice(0, 4).map((c) => (
            <Link key={c.id} to={`/blog?cat=${c.id}`}>{c.name}</Link>
          ))}
        </div>

        <div className="footer-col">
          <h4><i />ابقى على اطلاع</h4>
          <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
          {done ? <p className="success">تم الاشتراك بنجاح ✓</p> : (
            <form onSubmit={submit}>
              <input type="email" required placeholder="أدخل بريدك الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn btn-primary btn-block" type="submit">اشترك</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>© 2026 عدسة. صنع بكل <Icon name="heart" size={14} fill className="heart" /> جميع الحقوق محفوظة.</span>
          <span className="legal"><a href="#">سياسة الخصوصية</a><a href="#">شروط الخدمة</a></span>
        </div>
      </div>
    </footer>
  );
}
