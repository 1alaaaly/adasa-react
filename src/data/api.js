import raw from './posts.json'
// عدّل هنا فقط لو أسماء الحقول في ملف الداتا بتاعك مختلفة
const normalize = p => ({
  id: String(p.id), title: p.title, excerpt: p.excerpt, content: p.content,
  category: p.category, image: p.image, author: p.author, date: p.date,
})
export const posts = (raw.posts ?? raw).map(normalize)
export const categories = raw.categories ?? [...new Set(posts.map(p => p.category))]
