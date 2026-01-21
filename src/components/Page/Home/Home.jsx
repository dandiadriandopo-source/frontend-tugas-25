import Hero from "../../Hero/Hero";
import Artikel from "../../Artikel/Artikel";
import Yayasan from "../../yayasan/Yayasan";
import Footer from "../../footer/Footer";
import Navbar from "../../navbar/Navbar";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <h2>Riwayat Donasi Terbaru</h2>
      <Artikel />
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
};

export { Home };
