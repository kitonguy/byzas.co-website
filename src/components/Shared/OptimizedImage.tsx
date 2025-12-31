import { useState, useEffect, useRef } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none';
  sizes?: string;
  srcSet?: string;
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  objectFit = 'cover',
  sizes = '100vw',
  srcSet,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '100px',
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const aspectRatio = (height / width) * 100;

  const generateSrcSet = () => {
    if (srcSet) return srcSet;

    const baseName = src.replace(/\.(jpg|jpeg|png|webp)$/i, '');
    const ext = src.match(/\.(jpg|jpeg|png|webp)$/i)?.[0] || '.webp';

    return `${baseName}${ext} ${width}w`;
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ paddingBottom: `${aspectRatio}%` }}
    >
      <img
        ref={imgRef}
        src={isInView ? src : undefined}
        srcSet={isInView ? generateSrcSet() : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : 'auto'}
        onLoad={handleLoad}
        className={`absolute inset-0 w-full h-full object-${objectFit} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        sizes={sizes}
        style={{
          transform: 'translate3d(0,0,0)',
          willChange: isLoaded ? 'auto' : 'opacity',
        }}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-midnight-blue/50 animate-pulse" />
      )}
    </div>
  );
}
