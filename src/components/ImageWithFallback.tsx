import { useState } from 'react';
import { ArtworkMotif } from '../types/destination';
import { DestinationArtwork } from './DestinationArtwork';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  motif: ArtworkMotif;
  district: string;
  tamilName?: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  motif,
  district,
  tamilName,
  className = 'h-full w-full object-cover',
}: ImageWithFallbackProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (!src || failedUrl === src) {
    return <DestinationArtwork motif={motif} district={district} tamilName={tamilName} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedUrl(src)}
      className={className}
    />
  );
}
