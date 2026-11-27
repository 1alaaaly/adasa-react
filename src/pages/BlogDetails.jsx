import { useParams, Link, Navigate } from 'react-router-dom'
import { posts } from '../data/api.js'
export default function BlogDetails() {
  const { id } = useParams()
  const post = posts.find(p => p.id === id)
  if (!post) return <Navigate to="/404" replace/>   // تدوينة غير موجودة => 404
  const related = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3)
  return (
    <article className="details">
      <Link to="/blog">← رجوع للمدونة</Link>
      <img src={post.image} alt={post.title}/>
      <span className="tag">{post.category}</span>
      <h1>{post.title}</h1>
      <small>{post.author} • {post.date}</small>
      {post.content.split('\n\n').map((t, i) => <p key={i}>{t}</p>)}
      {related.length > 0 && <><h2>تدوينات ذات صلة</h2>
        <ul>{related.map(r => <li key={r.id}><Link to={`/blog/${r.id}`}>{r.title}</Link></li>)}</ul></>}
    </article>)
}
