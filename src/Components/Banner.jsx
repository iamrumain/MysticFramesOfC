import BannerImg from "../assets/banner.png";
import TypingText from "./Lab/TypingText";

const Banner = () => {
  return (
    <section id="banner" className="relative w-full h-screen overflow-hidden">
      <img
        src={BannerImg}
        alt="Photography Banner"
        className="w-full h-full object-cover"
      />

      {/* Optional Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
        <h1 className="text-white text-4xl md:text-6xl font-bold text-center">
          <TypingText text="Life, One Frame at a Time" />
        </h1>
      </div>
    </section>
  );
};

export default Banner;
