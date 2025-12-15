import About from "./Components/About";
import Banner from "./Components/Banner";
import Gallery from "./Components/Gallery/Gallery";
import MySkills from "./Components/MySkills/MySkills";
import Navbar from "./Components/Navbar";
import InstaLab from "./Components/InstaLab/InstaLab";

function App() {
  return (
    <>
      <Navbar />

      <Banner />
    
      <MySkills />
      <Gallery autoPlay={true} interval={10000} />

      <InstaLab />
        <About />
    </>
  );
}

export default App;
