import skbg from "../../assets/myskills/sk-bg.jpg";
import sk1 from "../../assets/myskills/sk-1.jpg";
import sk2 from "../../assets/myskills/sk-2.jpg";
import sk3 from "../../assets/myskills/sk-3.jpg";
import "./MySkills.css";

const MySkills = () => {
  const photos = [
    { id: 1, url: skbg },
    { id: 2, url: sk1 },
    { id: 3, url: sk2 },
    { id: 4, url: sk3 },
  ];

  return (
    <section
      id="mySkills"
      className="min-h-screen py-20 px-4 sm:px-8 lg:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT IMAGE */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-sm animated-border">
            <img
              src={photos[0].url}
              alt="Featured photography"
              className="border-img"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-8">
          <h3 className="text-blue-500 text-3xl sm:text-4xl font-semibold border-b border-blue-500/40 pb-2 mb-4 md:text-left text-center">
            My Work
          </h3>

          <p className="text-neutral-300 text-center text-sm sm:text-base leading-relaxed max-w-2xl mb-8 md:text-left">
            MysticFramesOfC is a photography page focused on capturing real
            moments, emotions, and visual stories through the lens. Each photo
            reflects a unique perspective, highlighting beauty in everyday life,
            nature, and human expression.
          </p>

          {/* IMAGE GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {photos.slice(1).map((pic) => (
              <div
                key={pic.id}
                className="
                  rounded-xl
                  border border-blue-400/30
                  bg-black/40
                  backdrop-blur
                  shadow-lg shadow-blue-500/20
                  overflow-hidden
                "
              >
                <img
                  src={pic.url}
                  alt="Photography work"
                  className="
                    w-full
                    aspect-square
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
