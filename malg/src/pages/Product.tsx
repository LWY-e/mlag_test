import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom'; // 라우팅을 위한 훅

import product_sub from '@assets/product/product_sub.png'
import black1 from '@assets/product/black1.png';
import black2 from '@assets/product/black2.png';
import black3 from '@assets/product/black3.png';
import white1 from '@assets/product/white1.png';
import white2 from '@assets/product/white2.png';
import white3 from '@assets/product/white3.png';
import black_com from '@assets/product/black_com.png';
import white_com from '@assets/product/white_com.png';
import img1 from '@assets/image/product_img1.jpg';
import img2 from '@assets/image/product_img2.jpg';
import img4 from '@assets/image/product_img4.jpg';
import img5 from '@assets/image/product_img5.jpg';
import img6 from '@assets/image/product_img6.jpg';
import img7 from '@assets/image/product_img7.jpg';
import img8 from '@assets/image/product_img8.png';
import img9 from '@assets/image/product_img9.jpg';
import useImagePreloader from '../hooks/useImagePreloader';

import '@css/product.css';
import SEO from '../components/SEO';

import ImageSlider from '../components/ImageSlider';

interface QnaItem {
  id: number;
  title: string;
  content: string;
  author: string;
  created_at: string;
  answer: string;
  answer_at: string;
}


// 제품 상세 이미지 동적 로드 (assets/image/product_detail/*.{png,gif})
const detailImageModules = import.meta.glob('../assets/image/product_detail/*.{png,jpg,jpeg,gif}', { eager: true });
const detailImages = Object.keys(detailImageModules)
  .sort((a, b) => {
    const aNum = parseInt(a.split('/').pop()?.split('.')[0] || '0');
    const bNum = parseInt(b.split('/').pop()?.split('.')[0] || '0');
    return aNum - bNum;
  })
  .map(key => (detailImageModules[key] as any).default);


const Product = () => {
  useImagePreloader([product_sub, black_com, white_com, img1, img2, img4, img5, img6, img7, img8, img9, ...detailImages]);
  const [selectedProductImage, setSelectedProductImage] = useState(white2); // Default to white2
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [qnaList, setQnaList] = useState<QnaItem[]>([]); // 변수명 중복 방지 (qna -> qnaList)
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState((location.state as any)?.activeTab || 'productInfo');
  const baseUrl = "http://eco-malg.kr";
  const tabsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const qaContainerRef = useRef<HTMLDivElement>(null);

  // 상세 페이지에서 "목록으로" 클릭 시 전달된 정보를 바탕으로 탭 선택 및 스크롤 이동
  useEffect(() => {
    const state = location.state as any;
    if (state?.activeTab) {
      setActiveTab(state.activeTab);

      if (state.scrollToQa) {
        tabsRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  }, [location.state]);

  // 질문하기 폼이 열릴 때 해당 위치로 자동 스크롤
  useEffect(() => {
    if (showForm) {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [showForm]);

  // 질문 폼 및 확장된 답변 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // 질문 폼 외부 클릭 시
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setShowForm(false);
      }
      // 확장된 Q&A 외부 클릭 시
      if (qaContainerRef.current && !qaContainerRef.current.contains(event.target as Node)) {
        setExpandedId(null);
      }
    };

    if (showForm || expandedId !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showForm, expandedId]);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "리파리움 여과기 CW-1905T",
    "image": [`${baseUrl}${white1}`, `${baseUrl}${black1}`],
    "description": "수경식물 식재 공간과 여과 기능이 통합된 어항용 수질 정화장치입니다. 작은 수조에 적합한 컴팩트한 사이즈로 디자인되어, 어항 내부 공간을 깔끔하게 연출할 수 있으며 시야를 방해하지 않습니다.",
    "sku": "CW-1905T",
    "brand": {
      "@type": "Brand",
      "name": "맑지(MALG)"
    }
  };


  const fetchQna = async () => {
    try {
      const response = await axios.get('/qna/list');
      if (Array.isArray(response.data)) {
        setQnaList(response.data);
      } else {
        console.error('Q&A 데이터 형식이 올바르지 않습니다:', response.data);
      }
    } catch (error) {
      console.error('Q&A 데이터를 불러오는데 실패했습니다:', error);
    }
  };

  useEffect(() => {
    fetchQna();
  }, []);

  const handleClick = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleItemDelete = async (id: number) => {
    const enteredPw = window.prompt('비밀번호 4자리를 입력해주세요.');
    if (enteredPw === null) return;

    if (enteredPw.length !== 4) {
      alert('비밀번호 4자리를 정확히 입력해주세요.');
      return;
    }

    try {
      await axios.post(`/qna/delete/${id}`, { password: enteredPw });
      alert('질문이 삭제되었습니다.');
      setExpandedId(null);
      fetchQna();
    } catch (err: any) {
      console.error('삭제 실패:', err);
      if (err.response && err.response.status === 401) {
        alert('비밀번호가 일치하지 않습니다.');
      } else {
        alert('질문 삭제에 실패했습니다.');
      }
    }
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setAuthor('');
    setPassword('');
    setShowPassword(false);
  };

  useEffect(() => {
    if (!showForm) {
      resetForm();
    }
  }, [showForm]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !author.trim() || !password.trim()) {
      alert('제목, 작성자, 비밀번호, 내용을 모두 입력해주세요.');
      return;
    }
    if (password.length !== 4) {
      alert('비밀번호는 4자리로 입력해주세요.');
      return;
    }
    try {
      await axios.post('/qna/create', { title, author, content, password });
      alert('질문이 등록되었습니다.');
      // 등록 후 입력창 초기화 및 목록 갱신
      setTitle('');
      setContent('');
      setAuthor('');
      setPassword('');
      setShowForm(false);
      fetchQna();
    } catch (error) {
      console.error('Error submitting content:', error);
      alert('질문 등록에 실패했습니다.');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'productInfo':
        return (
          <div className='product_spec_container'>
            <h1 style={{ fontSize: '25px' }}>제품사양</h1>
            <div>
              <h3>모델명</h3>
              <h4>CW-1905T</h4>
            </div>
            <div>
              <h3>제품크기</h3>
              <h4>151 x 67 x 202(mm)</h4>
            </div>
            <div>
              <h3>소비전력</h3>
              <h4>2.5W</h4>
            </div>
            <div>
              <h3>정격</h3>
              <h4>DC 5V 1A</h4>
            </div>
            <div>
              <h3>제조국</h3>
              <h4>대한민국</h4>
            </div>

            {/* 제품 상세 이미지 세로 나열 - 펼치기/접기 기능 추가 */}
            <div className={`product_detail_images_wrapper ${isExpanded ? 'expanded' : ''}`}>
              <div className="product_detail_images_vertical">
                {detailImages.map((src, index) => (
                  <img key={index} src={src} alt={`Product Detail ${index + 1}`} />
                ))}
              </div>
              {!isExpanded && (
                <div className="expand_overlay">
                  <button className="expand_btn" onClick={() => setIsExpanded(true)}>
                    상세정보 펼쳐보기 ∨
                  </button>
                </div>
              )}
            </div>
            {isExpanded && (
              <div className="collapse_container">
                <button className="collapse_btn" onClick={() => {
                  setIsExpanded(false);
                  const element = document.querySelector('.product_tabs');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  상세정보 접기 ∧
                </button>
              </div>
            )}
          </div>
        );
      case 'detailInfo':
        return (
          <div className='product_detail_container'>
            <h2>색상</h2>
            <h3>BLACK</h3>
            <ImageSlider images={[black1, black2, black3]} />
            <h3>WHITE</h3>
            <ImageSlider images={[white1, white2, white3]} />
          </div>
        );
      case 'qa':
        return (
          <div ref={qaContainerRef} className='product_qa_container' style={{ padding: '0 0 40px 0' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '20px',
              borderBottom: '2px solid #333',
              paddingBottom: '15px'
            }}>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '600' }}>Q&A</h3>
              {!showForm && (
                <button
                  className="qna-header-btn"
                  onClick={() => {
                    setShowForm(true);
                    setExpandedId(null);
                  }}
                >
                  질문남기기
                </button>
              )}
            </div>

            {showForm ? (
              <form ref={formRef} onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', marginBottom: '10px' }}>
                  <div style={{ width: '70%' }}>
                    <input
                      type="text"
                      className="qna-input"
                      placeholder="제목"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div style={{ width: '15%', paddingLeft: '10px' }}>
                    <input
                      type="text"
                      className="qna-input"
                      placeholder="작성자"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      required
                    />
                  </div>
                  <div style={{ width: '15%', paddingLeft: '10px' }}>
                    <div style={{ position: 'relative', width: '100%' }}>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="qna-input"
                        placeholder="비밀번호"
                        value={password}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, '');
                          if (val.length <= 4) setPassword(val);
                        }}
                        required
                        maxLength={4}
                        style={{ paddingRight: '40px' }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0',
                          display: 'flex',
                          alignItems: 'center',
                          color: '#adb5bd'
                        }}
                      >
                        {showPassword ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-6.66M14.12 14.12A3 3 0 1 1 9.88 9.88"></path>
                            <line x1="1" y1="1" x2="23" y2="23"></line>
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <textarea
                    className="qna-input"
                    placeholder="질문 내용을 입력하세요"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    style={{ height: '180px', resize: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button type="button" className="admin-button" onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}>
                    취소
                  </button>
                  <button type="submit" className="admin-button">
                    등록하기
                  </button>
                </div>
              </form>
            ) : (
              <>
                {Array.isArray(qnaList) && qnaList.length > 0 ? (
                  qnaList.map((item) => (
                    <div key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                      <div className="list-item" style={{ borderBottom: 'none', paddingLeft: '0' }} onClick={() => handleClick(item.id)}>
                        <h5 style={{ width: '70%', paddingLeft: '0', display: 'flex', alignItems: 'center', gap: '8px' }} className="list-title">
                          {item.title}
                          {item.answer ? (
                            <span style={{
                              fontSize: '11px',
                              color: '#228be6',
                              backgroundColor: 'rgba(34, 139, 230, 0.1)',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              fontWeight: '500'
                            }}>답변완료</span>
                          ) : (
                            <span style={{
                              fontSize: '11px',
                              color: '#999',
                              backgroundColor: '#f1f1f1',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              fontWeight: '500'
                            }}>답변대기</span>
                          )}
                        </h5>
                        <h5 style={{ width: '15%' }} className="list-title">{item.author}</h5>
                        <h5 style={{ width: '15%' }} className="list-title">
                          {item.created_at ? item.created_at.slice(0, 10) : '-'}
                        </h5>
                      </div>
                      {expandedId === item.id && (
                        <div style={{ padding: '30px 0', borderTop: '1px solid #eee' }}>
                          <div style={{ marginBottom: item.answer ? '30px' : '0' }}>
                            <h4 style={{ color: '#888', marginBottom: '10px', fontSize: '13px' }}>질문 내용</h4>
                            <div style={{ fontSize: '15px', color: '#444', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                              {item.content}
                            </div>
                          </div>

                          {item.answer && (
                            <div style={{ borderTop: '1px solid #f1f3f5', paddingTop: '30px' }}>
                              <h4 style={{ color: '#228be6', marginBottom: '10px', fontSize: '13px' }}>답변 :</h4>
                              <div style={{ fontSize: '15px', color: '#444', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: item.answer }} />
                              <div style={{ fontSize: '12px', color: '#999', marginTop: '10px', textAlign: 'right' }}>
                                {item.answer_at ? item.answer_at.slice(0, 10) : ''}
                              </div>
                            </div>
                          )}

                          <div style={{ marginTop: '20px', textAlign: 'right' }}>
                            <button
                              className="admin-button"
                              style={{ padding: '6px 20px', fontSize: '13px' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemDelete(item.id);
                              }}
                            >
                              삭제하기
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p style={{ textAlign: 'center', padding: '20px' }}>등록된 Q&A가 없습니다.</p>
                )}
              </>
            )}


          </div>
        );
      case 'componentsInfo':
        return (
          <div className='product_components_container'>
            <h1>제품 구매 전, 구성품을 꼭 확인 해주세요!</h1>
            <h3>전자 폐기물을 줄이기 위해 여과기에 어댑터가 포함되어 있지 않습니다.</h3>
            <div>
              <img
                src={black_com}
                alt="리파리움 여과기 블랙 색상 구성품"
                width='300px'
              />
              <img
                src={white_com}
                alt="리파리움 여과기 화이트 색상 구성품"
                width='300px'
              />
            </div>
            <h3 style={{ padding: '1rem 0 0 0' }}>1. 여과기 | 2. C타입 케이블 | 3. 필터 | 4. 호스 | 5. 사용설명서</h3>
          </div>
        );
      default:
        return null;
    }
  };

  return <section>
    <SEO
      title="리파리움 여과기 CW-1905T"
      description="수경재배와 여과 기능이 통합된 맑지(MALG)의 리파리움 여과기. 컴팩트한 디자인, UV 살균, 디지털 온도계 기능으로 최적의 수조 환경을 만듭니다."
      ogImage={white2}
      schema={productSchema} canonicalUrl={`${baseUrl}/product`} />
    <div className='container product'>
      <div className='product_top'>
        <div className='product_top_left'>
          <img
            src={selectedProductImage}
            alt="맑지 리파리움 여과기"
          />
          <div className='product_color'>
            <div className={`white ${selectedProductImage === white2 ? 'active' : ''}`} onClick={() => setSelectedProductImage(white2)}>
              <div></div>
            </div>
            <div className={`black ${selectedProductImage === black2 ? 'active' : ''}`} onClick={() => setSelectedProductImage(black2)}>
              <div></div>
            </div>
          </div>
        </div>
        <div className='product_top_right'>
          <h3>CW-1905T</h3>
          <h1>리파리움 여과기</h1>
          <h3>식물 재배용 배면 여과기</h3>
          <br />
          <h2>새로운 시선의 여과기, 내 방 속에 자연을 만들다.</h2>
          <br />
          <h4>수경식물 식재 공간과 여과 기능이 통합된 어항용 수질 정화장치입니다.</h4>
          <h4>작은 수조에 적합한 컴팩트한 사이즈로 디자인되어,</h4>
          <h4>어항 내부 공간을 깔끔하게 연출할 수 있으며 시야를 방해하지 않습니다.</h4>
          <h4>소비자의 편의를 고려해 수류 조절, UV 살균, 디지털 온도계 기능을 탑재하여</h4>
          <h4>수질 관리는 물론 청결한 수조 환경을 유지하는 데 도움을 주는 최신형 여과기입니다.</h4>
        </div>
      </div>
      <div className='product_bottom' ref={tabsRef}>
        <div className='product_tabs'>
          <ul>
            <li className={activeTab === 'productInfo' ? 'active' : ''} onClick={() => setActiveTab('productInfo')}>제품정보</li>
            <li className={activeTab === 'detailInfo' ? 'active' : ''} onClick={() => setActiveTab('detailInfo')}>상세정보</li>
            <li className={activeTab === 'qa' ? 'active' : ''} onClick={() => setActiveTab('qa')}>Q&A</li>
            <li className={activeTab === 'componentsInfo' ? 'active' : ''} onClick={() => setActiveTab('componentsInfo')}>구성품정보</li>
          </ul>
        </div>
        <div className='product_content'>
          {renderContent()}
        </div>
      </div>
    </div >
  </section>;
};

export default Product;