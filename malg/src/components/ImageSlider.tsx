import Slider from 'react-slick';
import '../css/imageSlider.css';
import useImagePreloader from '../hooks/useImagePreloader';

interface ImageSliderProps {
  images: string[];
}

const ImageSlider = ({ images }: ImageSliderProps) => {
  useImagePreloader(images);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="image-slider-container">
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index}>
            {img.endsWith('.mp4') || img.endsWith('.webm') ? (
              <video className="slider-image" src={img} autoPlay muted loop playsInline />
            ) : (
              <img src={img} alt={`slide-${index}`} className="slider-image"/>
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;
