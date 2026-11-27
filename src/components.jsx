import { Link } from 'react-router-dom'
export function PostCard({ post, list }) {
  return (
    <Link to={`/blog/${post.id}`} className={`card ${list ? 'list' : ''}`}>
      <img src={post.image} alt={post.title} loading="lazy"/>
      <div className="body">
        <span className="tag">{post.category}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <small>{post.author} • {post.date}</small>
      </div>
    </Link>)
}
