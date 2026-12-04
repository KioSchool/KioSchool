import { useEffect } from 'react';
import type { ColorType } from '@resources/colors';

const FAVICON_SELECTOR = 'link[rel="icon"]';
const FAVICON_SOURCE = '/logo192.png';
const FAVICON_SIZE = 64;
const FAVICON_CORNER_RADIUS = 14;
const LOGO_INSET = 8;

function useEnvironmentFavicon(backgroundColor: ColorType | null) {
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>(FAVICON_SELECTOR);
    if (!backgroundColor || !link) return undefined;

    let isCancelled = false;
    const logo = new Image();

    logo.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = FAVICON_SIZE;
      canvas.height = FAVICON_SIZE;
      const context = canvas.getContext('2d');
      if (isCancelled || !context) return;

      context.fillStyle = backgroundColor;
      context.beginPath();
      context.roundRect(0, 0, FAVICON_SIZE, FAVICON_SIZE, FAVICON_CORNER_RADIUS);
      context.fill();
      context.drawImage(logo, LOGO_INSET, LOGO_INSET, FAVICON_SIZE - LOGO_INSET * 2, FAVICON_SIZE - LOGO_INSET * 2);
      link.href = canvas.toDataURL();
    };
    logo.src = FAVICON_SOURCE;

    return () => {
      isCancelled = true;
    };
  }, [backgroundColor]);
}

export default useEnvironmentFavicon;
