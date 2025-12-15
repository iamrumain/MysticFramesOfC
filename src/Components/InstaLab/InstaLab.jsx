import InstaProfile from "./InstaProfile";
import SortableGallery from "./SortableGallery";
import TypingText from "./../Lab/TypingText";

export default function InstaLab() {
  return (
<section
  id="collection"
  className="md:py-20 md:px-4 sm:px-8 flex justify-center"
  aria-label="Instagram collection"
>
  <div
    className="
      w-full
      max-w-6xl
      mx-auto
      rounded-2xl
      border border-blue-500/40
      bg-black/40
      backdrop-blur
      px-4 sm:px-6 lg:px-10
      py-10
    "
  >
    {/* INSTAGRAM PROFILE */}
    <div className="md:mb-10">
      <InstaProfile />
    </div>

    {/* TITLE */}
    <h1
      className="
        text-white
        font-semibold
        text-center
        tracking-tight
        md:mb-8
        text-[clamp(1.8rem,5vw,3.5rem)]
      "
    >
      <TypingText text="Mystic Frames" />
    </h1>

    {/* SORTABLE GALLERY */}
    <SortableGallery />
  </div>
</section>

  );
}
