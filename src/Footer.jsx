const Footer = () => {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* TOP */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* BRAND */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-semibold text-lg tracking-wide">
              MysticFramesOfC
            </h3>
            <p className="mt-1 text-sm text-neutral-400 max-w-sm">
              A modern photography portfolio showcasing moments with clarity,
              depth, and emotion.
            </p>
          </div>

          {/* LINKS */}
          <nav className="flex gap-6 text-sm text-neutral-400">
            <a href="#home" className="hover:text-white transition">
              Home
            </a>
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#gallery" className="hover:text-white transition">
              Gallery
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>
        </div>

        {/* DIVIDER */}
        <div className="my-8 h-px bg-white/10" />

        {/* BOTTOM */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
          <p>
            © {new Date().getFullYear()} MysticFramesOfC. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/mysticframesofc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Twitter
            </a>
            <a
              href="mailto:your@email.com"
              className="hover:text-white transition"
            >
              Email
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
