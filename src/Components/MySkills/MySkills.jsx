import skbg from "../../assets/myskills/sk-bg.jpg";
import sk1 from "../../assets/myskills/sk-1.jpg";
import sk2 from "../../assets/myskills/sk-2.jpg";
import sk3 from "../../assets/myskills/sk-3.jpg";
import sk4 from "../../assets/myskills/sk-4.jpeg";
import "./MySkills.css";

const MySkills = () => {
  const photos = [
    { id: 1, url: skbg },
    { id: 2, url: sk1 },
    { id: 3, url: sk2 },
    { id: 4, url: sk3 },
    { id: 4, url: sk4 },
  ];
  return (
    <section
      id="mySkills"
      className="py-20 px-4 sm:px-8 lg:px-16"
      aria-label="My work section"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* LEFT FEATURE IMAGE */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-[320px] animated-border">
            <img
              src={photos[0].url}
              alt="Featured photography"
              className="border-img"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-8">
          <h3
            className="
              text-blue-500
              font-semibold
              tracking-tight
              border-b border-blue-500/40
              pb-2 mb-4
              text-center lg:text-left
              text-[clamp(1.6rem,4vw,2.5rem)]
            "
          >
            My Work
          </h3>

          <p
            className="
              text-neutral-300
              text-sm sm:text-base
              leading-relaxed
              max-w-2xl
              mb-10
              text-center lg:text-left
            "
          >
            MysticFramesOfC is a photography page focused on capturing real
            moments, emotions, and visual stories through the lens. Each photo
            reflects a unique perspective, highlighting beauty in everyday life,
            nature, and human expression.
          </p>

          {/* IMAGE GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {photos.slice(1).map((pic) => (
              <div
                key={pic.id}
                className="
                  relative
                  aspect-square
                  rounded-xl
                  overflow-hidden
                  border border-blue-400/30
                  bg-black/40
                  backdrop-blur
                  shadow-lg shadow-blue-500/20
                "
              >
                <img
                  src={pic.url}
                  alt="Photography work"
                  loading="lazy"
                  className="
                    w-full h-full
                    object-cover
                    transition-transform
                    duration-300
                    hover:scale-105
                  "
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MySkills;
