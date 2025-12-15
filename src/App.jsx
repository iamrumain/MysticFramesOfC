import About from "./Components/About";
import Banner from "./Components/Banner";
import Gallery from "./Components/Gallery/Gallery";
import MySkills from "./Components/MySkills/MySkills";
import Navbar from "./Components/Navbar";
import InstaLab from "./Components/InstaLab/InstaLab";
import Footer from "./Footer";

function App() {
  return (
    <>
      <Navbar />

      <Banner />
    
      <MySkills />
      <Gallery autoPlay={true} interval={10000} />

      <InstaLab />
        <About />
        <Footer/>
    </>
  );
}

export default App;
