import '../css/contact.css'
import { useState } from 'react';
import type { FormEvent } from 'react';
import Sidebar from '../components/Sidebar'; // Import Sidebar

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: '',
    privacy_agree: false
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.privacy_agree) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('문의 접수에 실패했습니다.');
      }

      alert('문의가 성공적으로 접수되었습니다.');
      // Reset form
      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        message: '',
        privacy_agree: false
      });
    } catch (error) {
      alert('문의 접수 중 오류가 발생했습니다. 다시 시도해주세요.');
      console.error('Error:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <section>
      <Sidebar />
      <div className="container contact">
        <div>
          <h1 style={{ padding: '3rem 1rem' }}>1:1 문의</h1>
          <h2>(필수) 개인정보 수집 이용에 대한 동의</h2>
          <div className="contact_row">
            <div>
              <div style={{ display: 'flex', paddingTop: '20px' }}>
                <h5>개인정보 수집 및 이용에 동의합니다.</h5>
                <input
                  style={{ width: '20px' }}
                  type="checkbox"
                  name="privacy_agree"
                  checked={formData.privacy_agree}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <h2>문의 내용</h2>
          <h3>* 항복은 필수 입력사항입니다.</h3>
          <form onSubmit={handleSubmit}>
            <div className="contact_row">
              <div>
                <h5>이름 *</h5>
                <input
                  className="contact_input small_input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <h5>회사명 *</h5>
                <input
                  className="contact_input small_input"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className='contact_row'>
              <div>
                <h5>연락처 *</h5>
                <input
                  className="contact_input small_input"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <h5>이메일 주소 *</h5>
                <input
                  className="contact_input small_input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="contact_row">
              <div>
                <h5>문의 내용</h5>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            <div className="contact_row" style={{ justifyContent: 'center' }}>
              <button type="submit" className="contact_button">
                <p>문의하기</p>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
};

export default Contact;
