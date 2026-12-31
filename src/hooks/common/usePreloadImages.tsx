import { useEffect } from 'react';

function usePreloadImages(urls: string[]) {
  useEffect(() => {
    urls.forEach((url) => {
      new Image().src = url;
    });
  }, [urls]);
}

export default usePreloadImages;
