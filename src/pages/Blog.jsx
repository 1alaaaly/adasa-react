import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import { articles, categories } from '../data.js';

const PER_PAGE = 6;

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'all';
  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);

  useEffect(() => setPage(1), [cat, query]);

  const filtered = useMemo(() => {
    const q = query.trim();
    return [...articles]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .filter((a) => (cat === 'all' || a.category === cat) && (!q || a.title.includes(q) || a.excerpt.includes(q)));
  }, [cat, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const setCat = (id) => (id === 'all' ? setParams({}) : setParams({ cat: id }));
  const goto = (p) => { setPage(p); window.scrollTo({ top: 380, behavior: 'smooth' }); };

  return (
    <>
      <section className="page-hero">
        <div className="container center-head">
          <span className="pill"><Icon name="news" size={14} /> مدونتنا <i className="dot-o" /></span>
          <h1>استكشف <span className="grad">مقالاتنا</span></h1>
          <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>
      </section>

      <div className="toolbar">
        <div className="container toolbar-inner">
          <label className="search">
            <Icon name="search" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث في المقالات..." />
          </label>
          <div className="filters">
            <button className={`filter ${cat === 'all' ? 'active' : ''}`} onClick={() => setCat('all')}>جميع المقالات</button>
            {categories.map((c) => (
              <button key={c.id} className={`filter ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>{c.name}</button>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="results-bar">
            <span>عرض <b>{filtered.length}</b> مقالات</span>
            <div className="view-toggle">
              <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="شبكة"><Icon name="grid" size={18} /></button>
              <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="قائمة"><Icon name="list" size={18} /></button>
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="empty">لا توجد مقالات مطابقة لبحثك.</p>
          ) : (
            <div className={view === 'grid' ? 'grid' : 'list'}>
              {visible.map((a) => <ArticleCard key={a.id} article={a} view={view} />)}
            </div>
          )}

          {pages > 1 && (
            <div className="pagination-wrap">
              <div className="pagination">
                <button disabled={page === 1} onClick={() => goto(page - 1)} aria-label="السابق"><Icon name="chevronRight" size={16} /></button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button key={p} className={p === page ? 'active' : ''} onClick={() => goto(p)}>{p}</button>
                ))}
                <button disabled={page === pages} onClick={() => goto(page + 1)} aria-label="التالي"><Icon name="chevronLeft" size={16} /></button>
              </div>
              <small>صفحة {page} من {pages}</small>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
