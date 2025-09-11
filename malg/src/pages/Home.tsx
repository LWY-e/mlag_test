import ImageSlider from '../components/ImageSlider';
import white1 from '@assets/product/white1.png';
import white2 from '@assets/product/white2.png';
import white3 from '@assets/product/white3.png';
import black1 from '@assets/product/black1.png';
import black2 from '@assets/product/black2.png';
import black3 from '@assets/product/black3.png';
import home1 from '@assets/image/main1.png';

import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import useImagePreloader from '../hooks/useImagePreloader';
import SEO from '../components/SEO';

import '@css/home.css'

const Home = () => {
    const sliderImages = [white1, white2, white3, black1, black2, black3];
    useImagePreloader([home1]);

    const { ref: ref1, inView: inView1 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref2, inView: inView2 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref3, inView: inView3 } = useInView({ triggerOnce: true, threshold: 0.1 });
    const { ref: ref4, inView: inView4 } = useInView({ triggerOnce: true, threshold: 0.1 });

    const getYouTubeEmbedUrl = (url: string) => {
        const regExp = /^(?:https?:\/\/(?:www\.)?youtube\.com\/(?:embed\/|watch\?v=|v\/)|https?:\/\/youtu\.be\/)([\w-]{11})(?:\S+)?$/;
        const match = url.match(regExp);
        return match ? `https://www.youtube.com/embed/${match[1]}` : null;
    };

    const youtubeEmbedUrl = getYouTubeEmbedUrl('https://www.youtube.com/watch?v=ES-38DmUoJU');


    return <>
        <SEO
            title="사람과 물고기 모두가 편안한 물생활"
            description="맑지(MALG)는 관상어와 사람 모두가 편안함을 느낄 수 있는 물생활을 위한 브랜드입니다. 새로운 시선의 리파리움 여과기를 만나보세요."
            ogImage={home1} canonicalUrl={'http://eco-malg.kr/'} />
        <section>
            <img src={home1} alt="맑지 리파리움 여과기가 설치된 어항" className={`home1_img ${inView1 ? 'fade-in-up' : ''}`} />
            <div className='container'>
                <div ref={ref1} className={`home1 home ${inView1 ? 'fade-in-up' : ''}`}>
                    <h1>Bring comfort to both fish and people</h1>
                    <h2>사람과 물고기 모두가 편안한 세상을 꿈꾸다</h2>
                    <div className='home2_img' />
                </div>
                <div ref={ref2} className={`home2 home ${inView2 ? 'fade-in-up' : ''}`}>
                    <div>
                        <div>
                            <div style={{ borderTop: '1px solid #d6dce2' }}>
                                <h1>Riparium Filter</h1>
                                <h4>새로운 시선의 여과기, 내 방 속에 자연을 만들다.</h4>
                            </div>
                            <ul className='home2_ul'>
                                <li>
                                    <strong>01</strong>
                                    <p>30 큐브 어항, 소폭 어항에 알맞게 들어가는 컴팩트한 사이즈</p>
                                </li>
                                <li>
                                    <strong>02</strong>
                                    <p>온도확인, 수류 단계, UV모드까지 한눈에 보는 OLED 터치 패널</p>
                                </li>
                                <li>
                                    <strong>03</strong>
                                    <p>작은 공극으로 분진을 효과적으로 제거하는 그립 필터</p>
                                </li>
                                <li>
                                    <strong>04</strong>
                                    <p>화이트 컬러와 블랙 컬러 두 가지 컬러로 깔끔하고 깨끗한 디자인</p>
                                </li>
                            </ul>
                            <button className='home2_button'><Link to="/product" ><p>더 알아보기</p></Link></button>
                        </div>
                        <div>
                            <ImageSlider images={sliderImages} />
                        </div>
                    </div>
                </div>
                <div ref={ref3} className={`home3 home ${inView3 ? 'fade-in-up' : ''}`}>
                    {youtubeEmbedUrl ? (
                        <iframe
                            width="100%"
                            height="600px"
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
                <div ref={ref4} className={`home4 home ${inView4 ? 'fade-in-up' : ''}`}>
                    <h1>Connect With Us</h1>
                    <h4>Schedule a quick call to learn how Area can turn your regional data into a powerful advantage.</h4>
                    <button className='home_button'><Link to="/contact" ><p>Learn More</p></Link></button>
                </div>
            </div>
        </section>
    </>;
};

export default Home;