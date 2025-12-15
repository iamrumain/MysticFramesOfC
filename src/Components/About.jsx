
import TypingText from "./Lab/TypingText";

const About = () => {
  return (
    <section id="about" className="text-center flex justify-center items-center  md:p-30">
      <div className="w-[80%] border-b border-sky-300 pb-10">
        <div className="md:text-left space-y-8  space-x-8  ">
          <h1 className="text-sky-500 text-xl md:text-7xl hover:text-blue-500 border-b pb-2 "><TypingText text="About Me"/></h1>

          <p className="text-sm md:text-md text-white ">
            I am a photography lover who enjoys capturing beautiful moments and
            real emotions through photos. Photography helps me express
            creativity and tell stories without using words. This photography
            gallery is a project made using React.js for learning and academic
            purposes. The main goal of this project is to display photos in a
            simple, organized, and attractive way that is easy for users to
            explore. While building this project, I learned important web
            development skills such as using React components, page navigation
            with React Router, and creating responsive designs that work well on
            all devices. I am always interested in learning new technologies and
            improving my skills in web development and design. This project
            shows my interest in combining creativity with technology to build
            useful and visually pleasing applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
