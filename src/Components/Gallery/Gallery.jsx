import { useEffect, useRef, useState } from "react";
import "./Gallery.css";

import img1 from "../../assets/gallery/gallery1.jpg";
import img2 from "../../assets/gallery/gallery2.jpg";
import img3 from "../../assets/gallery/gallery3.jpg";
import img4 from "../../assets/gallery/gallery4.jpg";
import img5 from "../../assets/gallery/gallery5.jpg";
import img6 from "../../assets/gallery/gallery6.jpg";

const images = [img1, img2, img3, img4, img5, img6];

export default function Gallery({ autoPlay = true, interval = 3500 }) {
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const isInteracting = useRef(false);
  const timerRef = useRef(null);

  /* AUTOPLAY */
  useEffect(() => {
    if (!autoPlay || isInteracting.current) return;

    timerRef.current = setInterval(() => {
      setActive((p) => (p + 1) % images.length);
    }, interval);

    return () => clearInterval(timerRef.current);
  }, [autoPlay, interval]);

  /* TOUCH */
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    isInteracting.current = true;
    clearInterval(timerRef.current);
  };

  const onTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - startX.current;
    isInteracting.current = false;

    if (Math.abs(diff) < 50) return;

    setActive((p) =>
      diff > 0 ? (p - 1 + images.length) % images.length : (p + 1) % images.length
    );
  };

  return (
    <section id="gallery" className="gallery-section">
      <header className="gallery-header">
        <h1>Gallery</h1>
        <p>
          A modern 3D gallery crafted to present photography with clarity, depth,
          and smooth motion.
        </p>
      </header>

      <div
        className="gallery-3d"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {images.map((img, i) => {
          const offset = i - active;

          return (
            <article
              key={i}
              className={`card-3d ${i === active ? "active" : ""}`}
              style={{
                transform: `
                  translateX(${offset * 16}rem)
                  translateZ(${offset === 0 ? 0 : -14}rem)
                  rotateY(${offset * -14}deg)
                `,
                zIndex: 20 - Math.abs(offset),
                opacity: Math.abs(offset) > 3 ? 0 : 1,
              }}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <img src={img} alt="Gallery" draggable={false} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
