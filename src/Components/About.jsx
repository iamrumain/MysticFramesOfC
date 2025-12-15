import TypingText from "./Lab/TypingText";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-8 flex justify-center"
      aria-label="About section"
    >
      <div className="w-full max-w-5xl border-b border-sky-300/40 pb-12">

        {/* CONTENT */}
        <div className="space-y-8 text-center md:text-left ">

          {/* HEADING */}
          <h1
            className="
              text-sky-500
              font-semibold
              tracking-tight
              border-b border-sky-500/40
              pb-3
              inline-block
              text-[clamp(1.5rem,5vw,4rem)]
              hover:text-blue-500
              transition-colors
            "
          >
            <TypingText text="About Me" />
          </h1>

          {/* PARAGRAPH */}
          <p
            className="
            
              text-neutral-300
              text-sm sm:text-base
              leading-relaxed
              max-w-3xl
            "
          >
            I am a photography lover who enjoys capturing beautiful moments and
            real emotions through photos. Photography helps me express creativity
            and tell stories without using words. This photography gallery is a
            project made using React.js for learning and academic purposes.
            <br /><br />
            The main goal of this project is to display photos in a simple,
            organized, and attractive way that is easy for users to explore.
            While building this project, I learned important web development
            skills such as using React components, page navigation with React
            Router, and creating responsive designs that work well on all
            devices.
            <br /><br />
            I am always interested in learning new technologies and improving my
            skills in web development and design. This project shows my interest
            in combining creativity with technology to build useful and visually
            pleasing applications.
          </p>

        </div>
      </div>
    </section>
  );
};

export default About;
