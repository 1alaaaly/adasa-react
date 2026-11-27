import { useState } from 'react';
import Icon from './Icons.jsx';

export function useSubscribe() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
    setEmail('');
  };
  return { email, setEmail, done, submit };
}

export default function Newsletter() {
  const { email, setEmail, done, submit } = useSubscribe();
  return (
    <section className="section">
      <div className="container">
        <div className="newsletter-card">
          <span className="newsletter-icon"><Icon name="mail" size={28} /></span>
          <h2>اشترك في <span className="grad">نشرتنا الإخبارية</span></h2>
          <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
          {done ? (
            <p className="success">شكراً لاشتراكك! سنراسلك قريباً.</p>
          ) : (
            <form className="newsletter-form" onSubmit={submit}>
              <input type="email" required placeholder="أدخل بريدك الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn btn-primary" type="submit">اشترك الآن</button>
            </form>
          )}
          <div className="newsletter-meta">
            <span className="faces"><i /><i /><i /></span>
            <span>انضم لـ <b>10,000+</b> مصور</span>
            <span className="dot">بدون إزعاج</span>
            <span className="dot">إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </div>
    </section>
  );
}
