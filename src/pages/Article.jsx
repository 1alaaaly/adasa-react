import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import Avatar from '../components/Avatar.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import {
  articles, getAuthor, getCategory, fmtDate, sectionsByCategory, compositionSections, authorBlurb,
} from '../data.js';

export default function Article() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState(0);

  const sections = article
    ? (article.id === 'composition-rules' ? compositionSections : sectionsByCategory[article.category])
    : [];

  useEffect(() => {
    if (!article) return undefined;
    const onScroll = () => {
      let cur = 0;
      sections.forEach((_, i) => {
        const el = document.getElementById(`sec-${i}`);
        if (el && el.getBoundingClientRect().top < 160) cur = i;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article, sections]);

  if (!article) {
    return (
      <div className="container section center-head">
        <h2>المقال غير موجود</h2>
        <Link to="/blog" className="btn btn-primary">العودة إلى المدونة</Link>
      </div>
    );
  }

  const author = getAuthor(article.authorId);
  const cat = getCategory(article.category);
  const related = articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const enc = encodeURIComponent;

  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  const jump = (i) => document.getElementById(`sec-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <article>
      <header className="article-hero" style={{ '--bg': `url(${article.image})` }}>
        <div className="article-hero-overlay" />
        <div className="container article-hero-inner">
          <nav className="crumbs">
            <Link to="/"><Icon name="home" size={16} fill /></Link>
            <Icon name="chevronLeft" size={14} />
            <Link to="/blog">المدونة</Link>
            <Icon name="chevronLeft" size={14} />
            <span>{cat.name}</span>
          </nav>
          <div className="article-meta">
            <span className="chip chip-orange chip-lg">{cat.name}</span>
            <span><Icon name="calendar" size={15} /> {fmtDate(article.date, { day: 'numeric', month: 'long' })}</span>
            <span><Icon name="clock" size={15} /> {article.minutes} دقائق للقراءة</span>
          </div>
          <h1>{article.title}</h1>
          <div className="author-chip">
            <Avatar author={author} size={52} ring />
            <span><b>{author.name}</b><small>{author.role}</small></span>
          </div>
        </div>
      </header>

      <div className="container article-layout">
        <div className="article-main">
          <blockquote className="lead">“{article.excerpt}”</blockquote>
          <p className="intro">
            {article.excerpt} في هذا المقال نستعرض الأفكار الأساسية وخطوات التطبيق العملي لتطوير مستواك في التصوير.
          </p>

          {sections.map(([title, text], i) => (
            <section key={title} id={`sec-${i}`} className="art-section">
              <h2><span className="h-icon"><Icon name="camera" size={22} /></span>{title}</h2>
              <p>{text}</p>
            </section>
          ))}

          <div className="box">
            <div className="box-head"><span className="h-icon sm"><Icon name="tag" size={16} /></span><b>الوسوم</b></div>
            <div className="tags">{article.tags.map((t) => <span key={t} className="tag">#{t}</span>)}</div>
          </div>

          <div className="box box-row">
            <div className="box-head"><span className="h-icon sm"><Icon name="share" size={16} /></span><b>شارك المقال</b></div>
            <div className="socials">
              <a className="social" href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(article.title)}`} target="_blank" rel="noreferrer" aria-label="X"><Icon name="x" /></a>
              <a className="social" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
              <a className="social" href={`https://wa.me/?text=${enc(article.title + ' ' + url)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
              <button className="social" onClick={copy} aria-label="نسخ الرابط" title={copied ? 'تم النسخ' : 'نسخ الرابط'}><Icon name="link" /></button>
            </div>
          </div>

          <div className="box author-box">
            <Avatar author={author} size={110} ring />
            <div>
              <small className="orange">كاتب المقال</small>
              <h3>{author.name}</h3>
              <span className="muted">{author.role}</span>
              <p>{authorBlurb}</p>
            </div>
          </div>
        </div>

        <aside className="sidebar">
          <div className="box toc">
            <div className="box-head"><span className="h-icon"><Icon name="list" size={20} /></span><b>محتويات المقال</b></div>
            <ol>
              {sections.map(([title], i) => (
                <li key={title}>
                  <button className={active === i ? 'active' : ''} onClick={() => jump(i)}>
                    <span className="num">{i + 1}</span>{title}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="box stat-duo">
            <div><Icon name="calendar" size={20} /><b>{fmtDate(article.date, { day: 'numeric', month: 'long' })}</b><small>تاريخ النشر</small></div>
            <div><Icon name="clock" size={20} /><b>{article.minutes} دقائق للقراءة</b><small>وقت القراءة</small></div>
          </div>

          <div className="box cta-box">
            <span className="newsletter-icon sm"><Icon name="mail" size={22} /></span>
            <b>لا تفوّت جديدنا</b>
            <p>اشترك للحصول على أحدث المقالات</p>
            <Link to="/blog" className="btn btn-primary btn-block">تصفح المزيد</Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head"><div><h2>مقالات ذات صلة</h2></div></div>
            <div className="grid">{related.map((a) => <ArticleCard key={a.id} article={a} />)}</div>
          </div>
        </section>
      )}
    </article>
  );
}
