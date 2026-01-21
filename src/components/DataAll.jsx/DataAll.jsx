import dataDonatur from "../../model/data.json";

export const DataAll = () => {
  const totalDataDonate = dataDonatur.length;
  const map = dataDonatur.map((d) => d.nominal);
  const totalDonasi = map.reduce((acc, curr) => acc + curr, 0);
  return (
    <div style={{ padding: "30px" }}>
      <h3>{totalDataDonate} orang telah berdonasi!</h3>
      <p style={{ textAlign: "justify", marginTop: "20px" }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur
        totam pariatur repellat recusandae quasi, repudiandae eaque soluta
        cumque eius. Vitae architecto deleniti quibusdam iure nihil. Laboriosam
        ipsam magni minima repellat quibusdam quod nesciunt blanditiis id. Saepe
        dolorem repudiandae quae esse iure excepturi ut, dolore id, enim
        deserunt tenetur impedit animi quasi maxime rerum consectetur similique
        facilis in expedita incidunt. Aliquid aut ipsam suscipit fugiat
        aspernatur temporibus voluptas deleniti veritatis magni itaque. Tenetur
        quae provident quo, quaerat maiores optio facere magnam dolor ab nihil
        corrupti mollitia. Repudiandae quo ipsum mollitia. Harum non
        perferendis, ipsum earum dolor voluptate eveniet sint accusamus iusto
        labore eligendi numquam itaque quisquam totam quibusdam, recusandae
        culpa neque in fugit officiis repellendus. Necessitatibus maiores,
        recusandae cupiditate unde officia dolorum eum dolor libero nisi ipsam
        dolore voluptates, sunt sequi cumque accusamus? Aspernatur ut molestiae
        consequatur. Tenetur sit, odio iure modi nulla fugiat molestias
        excepturi! Natus velit delectus nihil magni inventore iste dolor unde,
        aspernatur architecto perferendis iusto facere, explicabo quaerat, fuga
        corrupti corporis? Sunt repellat, molestiae aut vitae odit iure libero
        exercitationem quas aspernatur qui, esse alias unde maxime asperiores
        cum provident beatae cupiditate perspiciatis dolorum commodi ipsum
        placeat consectetur? Necessitatibus beatae atque suscipit cum recusandae
        incidunt blanditiis voluptatum?
      </p>
      <h3 style={{ marginTop: "20px" }}>Total Rp{totalDonasi} terkumpul!</h3>
    </div>
  );
};

export default DataAll;
