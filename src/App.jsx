import "./App.css";
import DataDonasi from "./components/dataDonasi/DataDonasi";
import Footer from "./components/footer/Footer";
import Hero from "./components/Hero/Hero";
import Header from "./components/navbar/Navbar";
import Yayasan from "./components/yayasan/Yayasan";

function App() {
  return (
    <div>
      <Header nama={"DonateDoIt"} />
      <Hero />
      <h2>Riwayat Donasi Terbaru</h2>
      <div className="big">
        <DataDonasi
          nama={"Dede Pardede"}
          nominal={3400}
          tanggal={"09-07-2025"}
          img={"../public/cuspic/istriGw.jpeg"}
        />
        <DataDonasi
          nama={"Bagus Purwanto"}
          nominal={90000}
          tanggal={"11-12-2025"}
          img={"../public/cuspic/istriGw.jpeg"}
        />
        <DataDonasi
          nama={"Nana Shimura"}
          nominal={24500}
          tanggal={"10-10-2025"}
          img={"../public/cuspic/istriGw.jpeg"}
        />
        <DataDonasi
          nama={"Shigaraki Tomura"}
          nominal={30000}
          tanggal={"13-9-2025"}
          img={"../public/cuspic/istriGw.jpeg"}
        />
        <DataDonasi
          nama={"Tom Holan"}
          nominal={1000000}
          tanggal={"30-2-2025"}
          img={"../public/cuspic/istriGw.jpeg"}
        />
        <DataDonasi
          nama={"Herry Maguaire"}
          nominal={3400}
          tanggal={"10-6-2025"}
          img={"../public/cuspic/istriGw.jpeg"}
        />
      </div>
      <div className="bungkusYaya">
        <Yayasan gambar={"../../public/yayasanLogo/hi.png"} />
        <Yayasan gambar={"../../public/yayasanLogo/dompet-dhuafa-hijau.webp"} />
        <Yayasan
          gambar={"../../public/yayasanLogo/Logo_BAZNAS_RI-Hijau-01.png"}
        />
        <Yayasan gambar={"../../public/yayasanLogo/logoRz.png"} />
        <Yayasan gambar={"../../public/yayasanLogo/pt_benih_baik_cover.jpeg"} />
        <Yayasan gambar={"../../public/yayasanLogo/rumah-yatim.png"} />
        <Yayasan gambar={"../../public/yayasanLogo/wecare.png"} />
      </div>
        <Footer nama={"DonateDoIt"} />
    </div>
  );
}

export default App;
