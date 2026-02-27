// 대용량 이미지는 public/ 폴더에서 정적 URL로 서빙 (빌드 메모리 절약)
const home1 = '/image/main1.png';
const mainImg = '/image/main_page/main.png';
const bottomImg = '/image/main_page/bottom.png';
const thumnail1 = '/image/main_page/thumnail1.png';
const thumnail2 = '/image/main_page/thumnail2.jpg';
const thumnail3 = '/image/main_page/thumnail3.png';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import useImagePreloader from '../hooks/useImagePreloader';
import SEO from '../components/SEO';

import '@css/home.css'

const Home = () => {
    // 모든 주요 이미지를 미리 로드하여 원활한 UX 제공
    useImagePreloader([home1, mainImg, bottomImg, thumnail1, thumnail2, thumnail3]);

    // 슬라이더 상태 관리
    const [topIdx, setTopIdx] = useState(0);
    const [p1Idx, setP1Idx] = useState(0);
    const [p2Idx, setP2Idx] = useState(0);
    const [p3Idx, setP3Idx] = useState(0);

    // 슬라이드용 이미지 배열
    const topSlides = [mainImg, home1];
    const p1Slides = [thumnail1, thumnail2];
    const p2Slides = [thumnail2, thumnail3];
    const p3Slides = [thumnail3, thumnail1];

    const { ref: ref1, inView: inView1 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref2, inView: inView2 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref3, inView: inView3 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref4, inView: inView4 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref5, inView: inView5 } = useInView({ triggerOnce: true, threshold: 0.1 });

    const getYouTubeEmbedUrl = (url: string) => {
        const regExp = /^(?:https?:\/\/(?:www\.)?youtube\.com\/(?:embed\/|watch\?v=|v\/)|https?:\/\/youtu\.be\/)([\w-]{11})(?:\S+)?$/;
        const match = url.match(regExp);
        return match ? `https://www.youtube.com/embed/${match[1]}` : null;
    };

    const youtubeEmbedUrl = getYouTubeEmbedUrl('https://www.youtube.com/watch?v=ES-38DmUoJU');

    return (
        <>
            <SEO
                title="사람과 물고기 모두가 편안한 물생활"
                description="맑지(MALG)는 관상어와 사람 모두가 편안함을 느낄 수 있는 물생활을 위한 브랜드입니다. 새로운 시선의 리파리움 여과기를 만나보세요."
                ogImage={home1} canonicalUrl={'http://eco-malg.kr/'} />
            <section id="home-section" style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', width: '100%', padding: 0 }}>
                {/* 상단 메인 배너 슬라이더 */}
                <div ref={ref1} className={`home_top home ${inView1 ? 'fade-in-up' : ''}`} style={{ backgroundImage: `url(${topSlides[topIdx]})` }}>
                    <div className='home_top_content'>
                        <h1>Riparium Filter</h1>
                        <h2>수경 식물과 물고기를 함께 기를 수 있는<br />사용자의 편의성을 고려한 여과기</h2>
                    </div>
                    <div className='slide_indicators'>
                        {topSlides.map((_, idx) => (
                            <span
                                key={idx}
                                className={`indicator ${topIdx === idx ? 'active' : ''}`}
                                onClick={() => setTopIdx(idx)}
                            ></span>
                        ))}
                    </div>
                </div>

                <div className='container'>
                    {/* NEW ITEMS 그리드 세션 */}
                    <div ref={ref2} className={`home2 home ${inView2 ? 'fade-in-up' : ''}`}>
                        <div className='new_items_container'>
                            <div className='new_items_header'>
                                <h1>NEW ITEMS</h1>
                                <h2>맑지의 첫 제품을 만나보세요!</h2>
                            </div>
                            <div className='new_items_grid'>
                                {/* 카드 1: 리파리움 여과기 */}
                                <div className='new_item_card'>
                                    <div className='new_item_img'>
                                        <img src={p1Slides[p1Idx]} alt="리파리움 여과기" />
                                    </div>
                                    <div className='item_dots'>
                                        {p1Slides.map((_, idx) => (
                                            <span
                                                key={idx}
                                                className={`dot ${p1Idx === idx ? 'active' : ''}`}
                                                onClick={() => setP1Idx(idx)}
                                            ></span>
                                        ))}
                                    </div>
                                    <div className='new_item_info'>
                                        <h3>리파리움 여과기</h3>
                                        <p>스마트한 물생활러를 위한 차세대 여과기</p>
                                    </div>
                                    <button className='buy_button'>
                                        <Link to="https://smartstore.naver.com/malg/products/12646879063">제품 구매 페이지</Link>
                                    </button>
                                </div>
                                {/* 카드 2: 필터 세트 */}
                                <div className='new_item_card'>
                                    <div className='new_item_img'>
                                        <img src={p2Slides[p2Idx]} alt="필터 세트" />
                                    </div>
                                    <div className='item_dots'>
                                        {p2Slides.map((_, idx) => (
                                            <span
                                                key={idx}
                                                className={`dot ${p2Idx === idx ? 'active' : ''}`}
                                                onClick={() => setP2Idx(idx)}
                                            ></span>
                                        ))}
                                    </div>
                                    <div className='new_item_info'>
                                        <h3>필터 세트</h3>
                                        <p>분진 완벽 제거! 필터 10개 세트</p>
                                    </div>
                                    <button className='buy_button'>
                                        <Link to="https://smartstore.naver.com/malg/products/12646942985">제품 구매 페이지</Link>
                                    </button>
                                </div>
                                {/* 카드 3: 소모품 세트 */}
                                <div className='new_item_card'>
                                    <div className='new_item_img transparent_bg'>
                                        <img src={p3Slides[p3Idx]} alt="필터/호스/어댑터" />
                                    </div>
                                    <div className='item_dots'>
                                        {p3Slides.map((_, idx) => (
                                            <span
                                                key={idx}
                                                className={`dot ${p3Idx === idx ? 'active' : ''}`}
                                                onClick={() => setP3Idx(idx)}
                                            ></span>
                                        ))}
                                    </div>
                                    <div className='new_item_info'>
                                        <h3>필터/호스/어댑터</h3>
                                        <p>리파리움 여과기 소모품 세트</p>
                                    </div>
                                    <button className='buy_button'>
                                        <Link to="https://smartstore.naver.com/malg/products/12745247606">제품 구매 페이지</Link>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 유튜브 영상 세션 */}
                    <div ref={ref3} className={`home3 home ${inView3 ? 'fade-in-up' : ''}`}>
                        {youtubeEmbedUrl ? (
                            <iframe
                                width="100%"
                                src={youtubeEmbedUrl}
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                title="YouTube video player"
                            ></iframe>
                        ) : (
                            <div dangerouslySetInnerHTML={{ __html: 'https://www.youtube.com/watch?v=ES-38DmUoJU' }} />
                        )}
                    </div>
                </div>

                {/* 하단 브랜드 스토리 배너 */}
                <div ref={ref5} className={`home_bottom home ${inView5 ? 'fade-in-up' : ''}`} style={{ backgroundImage: `url(${bottomImg})` }}>
                    <div className='home_bottom_content'>
                        <h1>Bring comfort to both fish and people</h1>
                        <h2>사람과 물고기 모두가 편안한 세상을 꿈꾸다</h2>
                        <button className='brand_story_button'>
                            <Link to="/company">BRAND STORY</Link>
                        </button>
                    </div>
                </div>

                <div className='container'>
                    {/* 하단 컨택트 세션 */}
                    <div ref={ref4} className={`home4 home ${inView4 ? 'fade-in-up' : ''}`}>
                        <h1>Connect With Us</h1>
                        <h4>도매 문의 및 1:1 문의 접수</h4>
                        <button className='home_button'>
                            <Link to="/contact" ><p>Connect <span className="arrow">↗</span></p></Link>
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;