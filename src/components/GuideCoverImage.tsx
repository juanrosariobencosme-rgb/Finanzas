import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface GuideCoverImageProps {
  src: string;
  alt: string;
  title: string;
  category?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function GuideCoverImage({
  src,
  alt,
  title,
  category,
  className = 'aspect-[16/10] w-full overflow-hidden bg-[#E7EFEC] dark:bg-[#081915]',
  imgClassName = 'w-full h-full object-cover',
  eager = false,
}: GuideCoverImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${className} flex flex-col justify-between p-5 bg-gradient-to-br from-[#0B3028] to-[#16836C] text-white`}
      >
        <BookOpen className="w-5 h-5 text-[#39D5A2]" />
        <div className="space-y-1">
          {category && <p className="text-xs font-semibold text-[#39D5A2]">{category}</p>}
          <p className="text-sm font-bold leading-snug line-clamp-2">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
