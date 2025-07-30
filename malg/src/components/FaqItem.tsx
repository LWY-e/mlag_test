import { useState } from 'react';

interface FaqItemProps {
  question: string;
  answer: string;
}

const FaqItem = ({ question, answer }: FaqItemProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div 
      className="faq-item" 
      onClick={() => setOpen(!open)}
      data-open={open}
    >
      <h4 className="list-title">
        {question}
        <span className="toggle-icon" style={{ float: 'right' }}>
          {open ? '−' : '+'}
          {/* ∨ ∧ */}
        </span>
      </h4>
      <p className="list-sub">{answer}</p>
    </div>
  );
};

export default FaqItem;
