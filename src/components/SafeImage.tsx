'use client';

import Image, { type ImageProps } from 'next/image';
import { type SyntheticEvent, useState } from 'react';
import { resolveImageUrl, IMAGE_FALLBACK, IMAGE_BLUR_DATA_URL } from '@/lib/image';

export interface SafeImageProps extends Omit<ImageProps, 'src' | 'alt'> {
  src?: string | null;
  alt?: string;
  fallbackSrc?: string;
}

export default function SafeImage({
  src,
  alt = 'Image',
  fallbackSrc = IMAGE_FALLBACK,
  placeholder = 'blur',
  blurDataURL = IMAGE_BLUR_DATA_URL,
  onError,
  ...props
}: SafeImageProps) {
  const resolvedSrc = resolveImageUrl(src);
  const [useFallback, setUseFallback] = useState(false);
  const currentSrc = useFallback ? fallbackSrc : resolvedSrc;

  const handleError = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    if (!useFallback) {
      setUseFallback(true);
    }
    if (onError) {
      onError(event);
    }
  };

  return (
    <Image
      key={resolvedSrc}
      {...props}
      src={currentSrc}
      alt={alt}
      onError={handleError}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
    />
  );
}
