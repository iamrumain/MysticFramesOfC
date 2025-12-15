import InstaProfile from "./InstaProfile";
import SortableGallery from "./SortableGallery";
import TypingText from "./../Lab/TypingText";

export default function InstaLab() {
  return (
    <section className="flex justify-center items-center text-center flex-col mt-10">
      <div className=" border-2 border-blue-500 rounded-xl w-[80%]">
        <InstaProfile />

        <h1 className="text-white text-3xl  md:text-6xl  ">

          <TypingText text="Mystic Frames" />
        </h1>
        <SortableGallery />
      </div>
    </section>
  );
}
