import "./DataDonasi.css";

function DataDonasi({ nama, nominal, tanggal, img }) {
  return (
    <div>
      <div className="card">
        <div>
          <img src={img} alt="gambar" />
        </div>
        <div>
          <ul>
            <li>{nama}</li>
            <li>${nominal}</li>
            <li>{tanggal}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DataDonasi;
