import Photo from "./_Photo";

interface MenuItem {
  src: string | null;
  alt: string;
  label: string;
}

interface MenuCarouselProps {
  items: MenuItem[];
}

/**
 * Automatically moves menu photos from right to left in a seamless loop.
 */
export default function MenuCarousel({ items }: MenuCarouselProps) {
  return (
    <div
      className="ohae-car"
      role="region"
      aria-roledescription="carousel"
      aria-label="Menu photos"
    >
      <div className="ohae-car-track">
        {[false, true].map((isDuplicate) => (
          <ul
            key={String(isDuplicate)}
            className="ohae-car-group"
            aria-hidden={isDuplicate || undefined}
          >
            {items.map((item, i) => (
              <li key={`${item.src}-${i}`} className="ohae-car-item">
                <Photo
                  className="ohae-car-photo"
                  src={item.src}
                  alt={item.alt}
                  label={item.label}
                  sizes="(max-width: 560px) 104vw, (max-width: 900px) 58.5vw, 32.5vw"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
