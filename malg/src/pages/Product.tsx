import { useState } from 'react';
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

import ImageSlider from '../components/ImageSlider';


const Product = () => {
  useImagePreloader([product_sub, black_com, white_com, img1, img2, img4, img5, img6, img7, img8, img9]);
  const [activeTab, setActiveTab] = useState('productInfo'); // Default active tab
  const [selectedProductImage, setSelectedProductImage] = useState(white2); // Default to white2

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
            <div className='product_img'>
              <img src={img7} alt="Product" />
              <img src={img2} alt="Product" />
              <img src={img1} alt="Product" />
              <img src={img9} alt="Product" />
              <img src={img8} alt="Product" />
              <div>
                <img src={img4} alt="Product" />
                <img src={img6} alt="Product" />
                <img src={img5} alt="Product" />
              </div>
            </div>
          </div>
        );
      case 'qa':
        return (
          <div className='product_qa_container'>
            <h3>Q&A 내용이 여기에 표시됩니다.</h3>
            {/* Add your Q&A content here */}
          </div>
        );
      case 'componentsInfo':
        return (
          <div className='product_components_container'>
            <h1 style={{fontSize : '20px', padding : '0 0 1rem 0'}}>제품 구매 전, 구성품을 꼭 확인 해주세요!</h1>
            <h3>전자 폐기물을 줄이기 위해 여과기에 어댑터가 포함되어 있지 않습니다.</h3>
            <div>
              <img
                src={black_com}
                alt="Components"
                width='300px'
              />
              <img
                src={white_com}
                alt="Components"
                width='300px'
              />
            </div>
            <h3 style={{padding : '1rem 0 0 0'}}>1. 여과기 2. C타입 케이블 3. 필터 4. 호스 5. 사용설명서</h3>
          </div>
        );
      default:
        return null;
    }
  };

  return <section>
    <div className='container product'>
      <div className='product_top'>
        <div className='product_top_left'>
          <img
            src={selectedProductImage}
            alt="Product"
          />
          <div className='product_color'>
            <div className='white' onClick={() => setSelectedProductImage(white2)}>
              <div></div>
            </div>
            <div className='black' onClick={() => setSelectedProductImage(black2)}>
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
      <div className='product_bottom'>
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
