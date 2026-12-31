import { cn } from 'cn';
import { VIDEOS } from '@/dados/obras';
import { Video } from './Video';

/** Os vídeos de drone das obras: um grande e os outros ao lado. */
export function VistasDoAlto({ className }: { className?: string }) {
  return (
    <div className={cn('grid gap-3 lg:grid-cols-3 lg:gap-4', className)}>
      {VIDEOS.map((v, i) => (
        <Video
          key={v.nome}
          {...v}
          className={cn('aspect-video rounded-2xl', i === 0 && 'lg:col-span-3 lg:aspect-[21/9]')}
        />
      ))}
    </div>
  );
}
