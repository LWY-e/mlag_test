import { useEffect } from 'react';

function useImagePreloader(imageUrls: string[]) {
  useEffect(() => {
    const preloadImages = () => {
      imageUrls.forEach((url) => {
        const img = new Image();
        img.src = url;
      });
    };

    preloadImages();
  }, [imageUrls]);
}

export default useImagePreloader;
