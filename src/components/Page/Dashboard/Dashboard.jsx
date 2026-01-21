import Navbar from "../../navbar/Navbar";
import Footer from "../../footer/Footer";
import DataAll from "../../DataAll.jsx/DataAll";

function Dashboard() {
  return (
    <div>
      <Navbar />
      <DataAll />
      <Footer nama={"DonateDoIt"} />
    </div>
  );
}

export default Dashboard;
