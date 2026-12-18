import { ImageZoom } from 'fumadocs-ui/components/image-zoom';

type Props = { src: string; alt: string; caption: string; width: number; height: number; maxWidth?: number; spacious?: boolean };

export function DocScreenshot({ src, alt, caption, width, height, maxWidth, spacious = false }: Props) {
  return (
    <figure className={`not-prose mx-auto ${spacious ? 'my-12 md:my-14' : 'my-8'} overflow-hidden rounded-xl border border-fd-border bg-fd-card`} style={maxWidth ? { maxWidth } : undefined}>
      <ImageZoom src={src} alt={alt} width={width} height={height} sizes="(max-width: 768px) 100vw, 800px" className="m-0 block h-auto w-full rounded-none" />
      <figcaption className="border-t border-fd-border px-4 py-3 text-sm leading-relaxed text-fd-muted-foreground">
        {caption} <a href={src} target="_blank" rel="noreferrer" className="whitespace-nowrap text-fd-primary underline underline-offset-4">View full size</a>
      </figcaption>
    </figure>
  );
}
