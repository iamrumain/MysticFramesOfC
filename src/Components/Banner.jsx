import BannerImg from "../assets/banner.png";
import TypingText from "./Lab/TypingText";

const Banner = () => {
  return (
    <section
      id="banner"
      className="relative w-full min-h-screen overflow-hidden"
      aria-label="Hero banner"
    >
      {/* BACKGROUND IMAGE */}
      <img
        src={BannerImg}
        alt="Photography banner background"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/40 to-black/70" />

      {/* CONTENT */}
      <div className="relative z-10 min-h-screen grid place-items-center px-4 text-center">
        <h1
          className="
            text-white
            font-bold
            leading-tight
            tracking-tight
            text-[clamp(2rem,6vw,4rem)]
            max-w-4xl
          "
        >
          <TypingText text="Life, One Frame at a Time" />
        </h1>
      </div>
    </section>
  );
};

export default Banner;
