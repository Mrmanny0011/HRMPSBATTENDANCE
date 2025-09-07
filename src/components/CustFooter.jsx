import React from "react";
import "./CustFooter.css";
const CustFooter = () => {
  let d = new Date();
  var year = d.getFullYear();

  return (
    <div Class="Footer">
      <p>
        Human Resource Management Office <br></br> City Government of Puerto
        Princesa <br></br> All right Reserved {year}
      </p>

      <div class="Img-Wrap">
        <img class="Img1" src={"./Img/LOGOS/HRMO.png"} alt="HRMO LOGO" />
        <img class="Img2" src={"./Img/LOGOS/CGPP.png"} alt="CGPP LOGO" />
      </div>
    </div>
  );
};

export default CustFooter;
