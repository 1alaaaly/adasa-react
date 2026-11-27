import { Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import Avatar from './Avatar.jsx';
import { getAuthor, getCategory, fmtDate } from '../data.js';

export function CoverImage({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
    />
  );
}

export default function ArticleCard({ article, view = 'grid' }) {
  const author = getAuthor(article.authorId);
  const cat = getCategory(article.category);
  return (
    <Link to={`/blog/${article.id}`} className={`card ${view === 'list' ? 'card-list' : ''}`}>
      <div className="card-img">
        <CoverImage src={article.image} alt={article.title} />
        <span className="chip chip-dark">{cat.name}</span>
      </div>
      <div className="card-body">
        <div className="meta">
          <span><Icon name="clock" size={14} /> {article.minutes} دقائق للقراءة</span>
          <i className="sep" />
          <span>{fmtDate(article.date)}</span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <div className="card-foot">
          <span className="author-mini">
            <Avatar author={author} size={40} />
            <span><b>{author.name}</b><small>{author.role}</small></span>
          </span>
          <span className="go"><Icon name="chevronRight" size={16} /></span>
        </div>
      </div>
    </Link>
  );
}
