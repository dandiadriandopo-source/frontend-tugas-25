import Detail from "../../Detail/Detail.jsx";
import Footer from "../../footer/Footer.jsx";
import Hero from "../../Hero/Hero.jsx";
import Navbar from "../../navbar/Navbar.jsx";

export const About = () => {
  return (
    <div>
      <Navbar />
      <Detail />
      <Hero />
      <br />
      <Footer nama={"DonateDoIt"} />
    </div>
  );
};
