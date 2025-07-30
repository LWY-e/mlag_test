import { useEffect, useState } from 'react';
import axios from 'axios';
import FaqItem from '../components/FaqItem';
import Sidebar from '../components/Sidebar'; // Import Sidebar
import '../css/faq.css';

const categories = ['제품', '주문/결제', '배송', '취소', '반품/교환', 'A/S', '기타'];

type Faq = {
  id: number;
  question: string;
  answer: string;
  category: string;
};

const Faq = () => {
  const [selectedCategory, setSelectedCategory] = useState('제품');
  const [faqs, setFaqs] = useState<Faq[]>([]); // 타입 지정

  useEffect(() => {
    axios
      .get('/faq/list')
      .then((res) => setFaqs(res.data))
      .catch((err) => console.error('FAQ 로드 실패:', err));
  }, []);

  const filteredFaqs = Array.isArray(faqs) ? faqs.filter((faq) => faq.category === selectedCategory) : [];

  return (
    <section>
      <Sidebar />
      <div className="container"> 
        <div>
          <h1 style={{ padding: '3rem 1rem' }}>FAQ</h1>
          <div className="faq-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`faq-tab ${cat === selectedCategory ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredFaqs.map((item) => (
            <FaqItem key={item.id} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
