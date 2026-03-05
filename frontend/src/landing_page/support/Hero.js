// import React from "react";

// function Hero() {
//   return (
//     <section className="container-fluid" id="supportHero">
//       <div className="p-5 " id="supportWrapper">
//         <div className="container-fluid">
//           <h1 className="ps-1">Support Portal</h1>
//           </div>
//         <a href="">Track Tickets</a>
//       </div>
//       <div className="row p-5 m-3">
//         <div className="col-6 p-3">
//           <h1 className="fs-3">
//             Search for an answer or browse help topics to create a ticket
//           </h1>
//           <input placeholder="Eg. how do I activate F&O" />
//           <br />
//           <a href="">Track account opening</a>
//           <a href="">Track segment activation</a>
//           <a href="">Intraday margins</a>
//           <a href="">Kite user manual</a>
//         </div>
//         <div className="col-6 p-3">
//           <h1 className="fs-3">Featured</h1>
//           <ol>
//             <li>
//               <a href="">Current Takeovers and Delisting - January 2024</a>
//             </li>
//             <li>
//               <a href="">Latest Intraday leverages - MIS & CO</a>
//             </li>
//           </ol>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;

import React from "react";

function Hero() {
  return (
    <div className="container my-5">

      {/* Curved Blue Card */}
      <section id="supportHero" className="rounded-4 p-5">

        {/* Top Row */}
        <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap">
          <h1 className="mb-3 mb-md-0">Support Portal</h1>
          <a href="#">Track Tickets</a>
        </div>

        {/* Main Row */}
        <div className="row g-5">

          {/* Left */}
          <div className="col-12 col-lg-7">
            <h4 className="mb-4">
              Search for an answer or browse help topics to create a ticket
            </h4>

            <input
              type="text"
              placeholder="Eg. how do I activate F&O"
              className="mb-4"
            />

            <div className="d-flex flex-wrap gap-4">
              <a href="#">Track account opening</a>
              <a href="#">Track segment activation</a>
              <a href="#">Intraday margins</a>
              <a href="#">Kite user manual</a>
            </div>
          </div>

          {/* Right */}
          <div className="col-12 col-lg-5">
            <h4 className="mb-4">Featured</h4>
            <ul className="list-unstyled">
              <li className="mb-3">
                <a href="#">
                  Current Takeovers and Delisting - January 2026
                </a>
              </li>
              <li>
                <a href="#">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ul>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Hero;