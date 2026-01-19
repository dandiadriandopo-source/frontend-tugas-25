import "./DataDonasi.css";

function DataDonasi({ nama, nominal, tanggal, sering, img }) {
  return (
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
      </div>{" "}
      {sering ? (
        <div
          style={{
            backgroundColor: "#e86b3e",
            borderRadius: "2px",
            marginTop: "10px",
          }}
        >
          <p style={{ color: "white" }}>Rutin Berdonasi</p>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default DataDonasi;
