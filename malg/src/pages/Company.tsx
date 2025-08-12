import '@css/company.css'

import logo from '@assets/logo/malg4.png'

const Company = () => {
    return (
        <section>
            <div className="container">
                <div className='about'>
                    <h1>맑지는 ‘관상어와 사람 모두가 편안함을 느낄 수 있는 물생활이 가능할까?’라는 질문에서 시작된 브랜드입니다.</h1>
                    <p>우리는 단순히 어항 관리 제품을 만드는 것이 아닌, 작은 물속 생명들이 건강하게 살아갈 수 있는 환경, 그리고 사람에게는 심리적 안정감을 주는 공간을 함께 만들어가고자 고민해왔습니다.</p>
                    <p>사용자와 생물 모두의 편안한 물생활을 위해, 제품의 연구부터 개발, 디자인, 제조까지 직접 수행하며 작은 수조 하나에도 생명에 대한 소중한 마음을 담아 하나하나 정성껏 솔루션을 만들어가고 있습니다.</p>
                    <p>앞으로도 ‘더 맑은 물, 더 편안한 삶’을 위한 브랜드가 되도록 노력하겠습니다.</p>

                </div>
                <div className="bi">
                    <h1>BI</h1>
                    <h3>'맑다'는 말처럼, 물이 더욱 투명하고 깨끗해지길 바라는 마음을 담아 '맑지(MALG)'가 탄생하게 되었습니다.</h3>
                    <img src={logo} alt='Logo'></img>
                </div>
            </div>
        </section>
    )
}

export default Company