import '../css/contact.css'
import { useState } from 'react';
import type { FormEvent } from 'react';
import Sidebar from '../components/Sidebar'; // Import Sidebar
import '../css/support-layout.css';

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
      <div className="support-container">
        <Sidebar />
        <div className="container contact">
          <div>
            <h1 className="faq_h1">1:1 문의</h1>
            <h2>(필수) 개인정보 수집 이용에 대한 동의</h2>
            <div className="privacy-policy-box">
              <p>
                <strong>에코피스(주)(이하 '회사'라 한다)는 고객님의 문의사항에 대한 답변 및 안내를 위하여 필요한 최소한의 범위 내에서 개인정보를 수집하고 있습니다. </strong>
                <br />
                <strong>1. 수집하는 개인정보 항목</strong>
                <br />
                회사는 문의 접수를 위해 아래와 같은 개인정보를 수집하고 있습니다.
                <br />
                - 필수항목 : 이름, 회사명, 연락처, 이메일 주소
                <br />
                <br />
                <strong>2. 개인정보의 수집 및 이용목적</strong>
                <br />
                회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다.
                <br />
                - 문의 내용 확인 및 답변 처리
                <br />
                <br />
                <strong>3. 개인정보의 보유 및 이용기간</strong>
                <br />
                원칙적으로, 개인정보 수집 및 이용목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 관계법령의 규정에 의하여 보존할 필요가 있는 경우 회사는 아래와 같이 관계법령에서 정한 일정한 기간 동안 회원정보를 보관합니다.
                <br />
                - 보존 항목 : 이름, 회사명, 연락처, 이메일 주소
                <br />
                - 보존 근거 : 전자상거래 등에서의 소비자보호에 관한 법률
                <br />
                - 보존 기간 : 3년
                <br />
                <br />
                <strong>4. 동의를 거부할 권리 및 동의 거부에 따른 불이익</strong>
                <br />
                고객님께서는 개인정보 수집 및 이용에 대한 동의를 거부할 수 있습니다. 단, 동의를 거부할 경우 문의 접수가 제한될 수 있습니다.
              </p>
            </div>
            <div className="contact_row">
              <div>
                <div style={{ display: 'flex', paddingTop: '20px' }}>
                  <h5>개인정보 수집 및 이용에 동의합니다.</h5>
                  <input
                    style={{ width: '20px', marginLeft: '1rem' }}
                    type="checkbox"
                    name="privacy_agree"
                    checked={formData.privacy_agree}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <h2>문의 내용</h2>
            <h3>* 항목은 필수 입력사항입니다.</h3>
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
      </div>
    </section>
  )
};

export default Contact;
