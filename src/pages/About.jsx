import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import Avatar from '../components/Avatar.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { authors } from '../data.js';

const values = [
  { icon: 'camera', title: 'شغف بالصورة', text: 'نؤمن أن كل صورة تحمل قصة، ونساعدك على سردها بإتقان.' },
  { icon: 'users', title: 'مجتمع داعم', text: 'مصورون من كل المستويات يتشاركون الخبرات والملاحظات.' },
  { icon: 'star', title: 'جودة المحتوى', text: 'مقالات مراجعة بعناية وتجارب عملية من محترفين.' },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container center-head">
          <span className="pill"><Icon name="info" size={14} /> من نحن <i className="dot-o" /></span>
          <h1>نحن نؤمن بقوة <span className="grad">الصورة</span></h1>
          <p>عدسة مدونة عربية متخصصة في فن التصوير الفوتوغرافي، نشارك فيها أسرار المحترفين ونصائح عملية لكل من يحمل كاميرا.</p>
        </div>
      </section>

      <section className="section">
        <div className="container cat-grid three">
          {values.map((v) => (
            <div key={v.title} className="cat-card">
              <span className="cat-icon"><Icon name={v.icon} size={22} /></span>
              <h4>{v.title}</h4>
              <small className="wrap">{v.text}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="center-head">
            <h2>فريق الكتّاب</h2>
            <p>مصورون يحبون ما يفعلونه</p>
          </div>
          <div className="team">
            {authors.map((a) => (
              <div key={a.id} className="team-card">
                <Avatar author={a} size={84} ring />
                <b>{a.name}</b>
                <small>{a.role}</small>
              </div>
            ))}
          </div>
          <div className="center-head" style={{ marginTop: 40 }}>
            <Link to="/blog" className="btn btn-primary btn-lg">تصفح المقالات <Icon name="arrowLeft" size={18} /></Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
