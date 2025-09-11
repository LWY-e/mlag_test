import '@css/company.css'

import logo1 from '@assets/logo/company_logo1.png'
import logo2 from '@assets/logo/company_logo2.png'
import logo3 from '@assets/logo/company_logo3.png'
import logo4 from '@assets/logo/company_logo4.png'
import company5 from '@assets/image/company5.png'
import useImagePreloader from '../hooks/useImagePreloader';
import SEO from '../components/SEO';

const Company = () => {
    useImagePreloader([logo1, logo2, logo3]);

    return (
        <section className='company_section'>
            <SEO
                title="브랜드 스토리"
                description="더 맑은 물, 더 편안한 삶을 위한 맑지(MALG)의 비전과 미션. 생명에 대한 소중한 마음을 담아 솔루션을 만들어갑니다." canonicalUrl={'http://eco-malg.kr/company'}            />
            <div className="container company">
                <div className='about'>
                    <div className='about1'>
                        <p>맑지는</p>
                        <p><strong>‘관상어와 사람 모두가</strong> </p>
                        <p><strong>편안함을 느낄 수 있는 물생활이 가능할까?’</strong></p>
                        <p>라는 질문에서 시작된 브랜드입니다.</p>
                    </div>
                    <div className='about2'>
                        <div>
                            <img src={company5} alt='맑지(MALG) 제품과 어항' />
                        </div>
                        <div>
                            <h1>
                                Bring comfort to
                            </h1>
                            <h1>
                                Both Fish and People
                            </h1>
                            <br />
                            <p>맑지는 단순히 어항 관리 제품을 만드는 것이 아닌,</p>
                            <p><strong>작은 물속 생명들이 건강하게 살아갈 수 있는 환경,</strong></p>
                            <p>그리고 <strong>사람에게는 심리적 안정감을 주는 공간</strong>을</p>
                            <p>함께 만들어가고자 고민했습니다.</p>
                            <br />
                            <h5>사용자와 생물 모두의 편안한 물생활을 위해, 제품의 연구부터</h5>
                            <h5>개발, 디자인, 제조까지 직접 수행하며 작은 수조 하나에도</h5>
                            <h5>생명에 대한 소중한 마음을 담아 하나하나 정성껏 솔루션을 만들어가고 있습니다.</h5>
                            <br />
                            <h5>앞으로도 '더 맑은 물, 더 편안한 삶'을 위한 브랜드가 되도록 노력하겠습니다.</h5>
                        </div>
                    </div>
                </div>
                <div className='vision'>
                    <div className='vision1'>
                        <h1>Vision</h1>
                        <p>――</p>
                        <p>Bring Comfort to</p>
                        <p>both Fish and People</p>
                    </div>
                    <div className='vision2'>
                        <h1>Mission</h1>
                        <p>――</p>
                        <p>Designing Harmony</p>
                        <p>for Water and People</p>
                    </div>
                </div>
                <div className="bi">
                    <div className='bi_left'>
                        <h1>BI</h1>
                        <p>'맑다' '맑은'의 의미를 가진 맑지입니다.</p>
                        <p>물이 더욱 투명하고 깨끗해지기를 바라는</p>
                        <p>마음을 담아</p>
                        <p>'맑지(MALG)'가 탄생하게 되었습니다.</p>
                    </div>
                    <div className='bi_right'>
                        <div>
                            <h2 >Corporate Identity</h2>
                            <div className='bi1'>
                                <img src={logo4} alt='맑지(MALG) 로고' />
                            </div>
                        </div>
                        <div>
                            <div className='bi2'>
                                <h2>Color</h2>
                                <div>
                                    <div>
                                        <img src={logo1} alt='맑지 브랜드 컬러' />
                                        <p>Brand Color</p>
                                    </div>
                                    <div>
                                        <img src={logo2} alt='맑지 화이트 컬러' />
                                        <p>White</p>
                                    </div>
                                    <div>
                                        <img src={logo3} alt='맑지 블랙 컬러' />
                                        <p>Black</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Company