import { Link } from 'react-router-dom'
export default function NotFound() {
  return (<div className="nf"><h1>404</h1><p>الصفحة التي تبحث عنها غير موجودة.</p>
    <Link to="/" className="btn">العودة للرئيسية</Link></div>)
}
