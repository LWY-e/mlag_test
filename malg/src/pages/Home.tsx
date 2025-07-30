import ImageSlider from '../components/ImageSlider';
import white1 from '@assets/product/white1.png';
import white2 from '@assets/product/white2.png';
import white3 from '@assets/product/white3.png';
import black1 from '@assets/product/black1.png';
import black2 from '@assets/product/black2.png';
import black3 from '@assets/product/black3.png';

import '@css/home.css'

const Home = () => {
    const sliderImages = [white1, white2, white3, black1, black2, black3];

    return <>
        <section>
            <div className='container'>
                <div className='home1 home'>
                    <h1>Bring comfort to both fish and people</h1>
                    <h2>사람과 물고기 모두가 편안한 세상을 꿈꾸다</h2>
                    <div className='home1_img1'></div>
                    <div className='home1_img2'></div>
                </div>
                <div className='home2 home'>
                    <div>
                        <div>
                            <h1>Riparium Filter</h1>
                            <h4>새로운 시선의 여과기, 내 방 속에 자연을 만들다.</h4>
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
                            <button><a href='/product'><p>더 알아보기</p></a></button>
                        </div>
                        <div>
                            <ImageSlider images={sliderImages} />
                        </div>
                    </div>
                </div>
                <div className='home3 home'>

                </div>
                <div className='home4 home'>
                    <h1>Connect With Us</h1>
                    <h4>Schedule a quick call to learn how Area can turn your regional data into a powerful advantage.</h4>
                    <button>Learn More</button>
                </div>
            </div>
        </section>
    </>;
};

export default Home;
