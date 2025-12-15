import About from "./Components/About";
import Banner from "./Components/Banner";
import Gallery from "./Components/Gallery/Gallery";
import MySkills from "./Components/MySkills/MySkills";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      {/* <About/> */}
      <MySkills />
      <Gallery autoPlay={true} interval={10000} />
 
    </>
  );
}

export default App;
