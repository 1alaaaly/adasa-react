import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import Avatar from '../components/Avatar.jsx';
import ArticleCard, { CoverImage } from '../components/ArticleCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { articles, authors, categories, countByCategory, getAuthor, getCategory, fmtDate } from '../data.js';

const stats = [
  { icon: 'news', value: '50+', label: 'مقالة' },
  { icon: 'users', value: '+10ألف', label: 'قارئ' },
  { icon: 'folder', value: String(categories.length - 1), label: 'تصنيفات' },
  { icon: 'pen', value: String(authors.length - 2), label: 'كاتب' },
];

export default function Home() {
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const latest = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <span className="pill"><i className="dot-o" /> مرحباً بك في عدسة</span>
          <h1>اكتشف <span className="grad">فن</span><br />التصوير الفوتوغرافي</h1>
          <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
          <div className="hero-actions">
            <Link to="/blog" className="btn btn-primary btn-lg">استكشف المقالات <Icon name="arrowLeft" size={18} /></Link>
            <Link to="/about" className="btn btn-outline btn-lg"><Icon name="info" size={18} /> اعرف المزيد</Link>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <Icon name={s.icon} size={22} />
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="pill"><i className="dot-o" /> مميز</span>
              <h2>مقالات مختارة</h2>
              <p>محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="btn btn-primary">عرض الكل <Icon name="chevronLeft" size={16} /></Link>
          </div>
          <div className="featured-list">
            {featured.map((a) => {
              const author = getAuthor(a.authorId);
              return (
                <Link key={a.id} to={`/blog/${a.id}`} className="featured">
                  <div className="featured-img">
                    <CoverImage src={a.image} alt={a.title} />
                    <span className="chip chip-orange"><Icon name="star" size={13} fill /> مميز</span>
                  </div>
                  <div className="featured-body">
                    <div className="meta">
                      <span className="chip chip-soft">{getCategory(a.category).name}</span>
                      <span><Icon name="clock" size={14} /> {a.minutes} دقائق للقراءة</span>
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                    <div className="featured-foot">
                      <span className="author-mini">
                        <Avatar author={author} size={48} ring />
                        <span><b>{author.name}</b><small>{fmtDate(a.date)}</small></span>
                      </span>
                      <span className="read-link">اقرأ المقال <Icon name="arrowLeft" size={16} /></span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="center-head">
            <span className="pill"><i className="dot-o" /> التصنيفات</span>
            <h2>استكشف حسب الموضوع</h2>
            <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
          <div className="cat-grid">
            {categories.map((c) => (
              <Link key={c.id} to={`/blog?cat=${c.id}`} className="cat-card">
                <span className="cat-icon"><Icon name={c.icon} size={22} /></span>
                <h4>{c.name}</h4>
                <small>{countByCategory(c.id)} مقالة</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="pill"><i className="dot-o" /> الأحدث</span>
              <h2>أحدث المقالات</h2>
              <p>محتوى جديد طازج من المطبعة</p>
            </div>
            <Link to="/blog" className="text-link"><Icon name="arrowLeft" size={16} /> عرض جميع المقالات</Link>
          </div>
          <div className="grid">
            {latest.map((a) => <ArticleCard key={a.id} article={a} />)}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
