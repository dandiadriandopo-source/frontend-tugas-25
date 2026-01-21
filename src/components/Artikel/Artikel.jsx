import { useState } from "react";
import dataDonatur from "../../model/data.json";
import DataDonasi from "../dataDonasi/DataDonasi";

function Artikel() {
  const [search, setSearch] = useState("");

  const findSearch = dataDonatur.filter((d) =>
    d.nama.toLowerCase().includes(search),
  );

  const handleChangeSearch = (e) => {
    setSearch(e.target.value);
  };
  return (
    <div>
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
    </div>
  );
}

export default Artikel;
