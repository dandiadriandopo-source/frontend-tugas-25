import "./App.css";
import DataDonasi from "./components/dataDonasi/DataDonasi";
import Footer from "./components/footer/Footer";
import Hero from "./components/Hero/Hero";
import Header from "./components/navbar/Navbar";
import Yayasan from "./components/yayasan/Yayasan";
import dataDonatur from "./model/data.json";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  const findSearch = dataDonatur.filter((d) =>
    d.nama.toLowerCase().includes(search)
  );

  const handleChangeSearch = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div>
      <Header nama={"DonateDoIt"} />
      <Hero />
      <h2>Riwayat Donasi Terbaru</h2>
      <div className="cari">
        <input
          type="text"
          onChange={handleChangeSearch}
          placeholder="Cari riwayat donasi ..."
        />
        <small>
          {search.length === 0 ? (
            ""
          ) : (
            <div>
              Ditemukan <b style={{ color: "#e86b3e" }}>{findSearch.length} </b>
              data untuk pencarian <b style={{ color: "#e86b3e" }}>{search}</b>
            </div>
          )}
        </small>
      </div>
      <div className="big">
        {findSearch.map((donatur, index) => {
          return (
            <div key={index}>
              <DataDonasi
                nama={donatur.nama}
                nominal={donatur.nominal}
                tanggal={donatur.tanggal}
                sering={donatur.sering ? true : false}
                img={donatur.profil}
              />
            </div>
          );
        })}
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
