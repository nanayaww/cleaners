import Action from "./Action";
import Navbar from "./components/Navbar";
import Footer from "./Footer";
import Home from "./Home";
import Profile from "./Profile";
import Reviews from "./Reviews";
import Services from "./Services";
import WhyChooseUs from "./WhyChooseUs";

function App() {
  return (
    <div className=" font-inter">
      <Navbar />
      <Home />
      <div className="sm:w-[80%] sm:m-auto">
        <Services />
        <WhyChooseUs />
        <Profile />
        {/* <Action /> */}
        <Reviews />
      </div>

      <Footer />
    </div>
  );
}

export default App;
