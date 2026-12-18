type DocVideoProps = {
  src: string;
  poster: string;
  title: string;
  caption: string;
};

/** Silent product demonstrations complement the written instructions beneath them. */
export function DocVideo({ src, poster, title, caption }: DocVideoProps) {
  return (
    <figure className="not-prose my-8 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <video
        controls
        playsInline
        preload="none"
        poster={poster}
        aria-label={title}
        className="block aspect-video w-full bg-fd-muted object-contain"
      >
        <source src={src} type="video/mp4" />
        <a href={src}>Watch {title}</a>
      </video>
      <figcaption className="border-t border-fd-border px-4 py-3 text-sm leading-relaxed text-fd-muted-foreground">
        <span className="font-medium text-fd-foreground">{title}.</span>{' '}
        {caption}
      </figcaption>
    </figure>
  );
}
