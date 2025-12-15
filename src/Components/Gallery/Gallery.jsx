import { useEffect, useRef, useState } from "react";
import "./Gallery.css";
import img1 from "../../assets/gallery/gallery1.jpg";
import img2 from '../../assets/gallery/gallery2.jpg';
import img3 from '../../assets/gallery/gallery3.jpg';
import img4 from '../../assets/gallery/gallery4.jpg';
import img5 from '../../assets/gallery/gallery5.jpg';
import img6 from '../../assets/gallery/gallery6.jpg';



const images = [img1, img2, img3 , img4, img5, img6];


export default function Gallery({ autoPlay = true, interval = 3500  }) {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!autoPlay) return;
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, interval]);

  return (
    <section className="gallery-section">
      <h1 className="mt-20 text-sm md:text-7xl sm:text-base text-white text-center max-w-md">Gallery</h1>

      <div className="gallery-3d">
        {images.map((img, i) => {
          const offset = i - active;
          return (
    
            <article
               
              key={i}
              className={`card-3d ${i === active ? "active" : ""}`}
              style={{
                transform: `
                  translateX(${offset * 22}rem)
                  translateZ(${i === active ? 0 : -18}rem)
                  rotateY(${offset * -18}deg)
                `,
                zIndex: 10 - Math.abs(offset),
              }}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >

              <img src={img} alt="" draggable={false} />
            </article>
        

          );
        })}
      </div>

            <p className="mt-4 text-sm sm:text-base text-neutral-400 text-center max-w-md">
  A modern 3D gallery crafted to present photography with clarity, depth, and smooth motion.
</p>
    </section>
  );
}