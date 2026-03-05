// import React from "react";

// function Pricing() {
//   return (
//     <div className="container">
//       <div className="row">
//         <div className="col-4">
//           <h1 className="mb-3 fs-2">Unbeatable pricing</h1>
//           <p>
//             We pioneered the concept of discount broking and price transparency
//             in India. Flat fees and no hidden charges.
//           </p>
//           <a href="" style={{ textDecoration: "none" }}>
//             See Pricing{" "}
//             <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
//           </a>
//         </div>
//         <div className="col-2"></div>
//         <div className="col-6  mb-5">
//           <div className="row text-center">
//             <div className="col p-3 border">
//               <h1 className="mb-3">₹0</h1>
//               <p>
//                 Free equity delivery and
//                 <br />
//                 direct mutual funds
//               </p>
//             </div>
//             <div className="col p-3 border">
//               <h1 className="mb-3">₹20</h1>
//               <p>Intraday and F&O</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Pricing;

import React from "react";

function Pricing() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* LEFT CONTENT */}
        <div className="col-12 col-lg-5 mb-4 mb-lg-0">
          <h2 className="fw-semibold mb-3">
            Unbeatable pricing
          </h2>

          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <a href="#" className="text-decoration-none">
            See pricing →
          </a>
        </div>

        {/* RIGHT PRICING CARDS */}
        <div className="col-12 col-lg-7">
          <div className="row text-center">

            <div className="col-12 col-md-6 mb-3">
              <div className="p-4 border rounded h-100">
                <h3 className="fw-bold">₹0</h3>
                <p className="text-muted mb-0">
                  Free equity delivery and direct mutual funds
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6 mb-3">
              <div className="p-4 border rounded h-100">
                <h3 className="fw-bold">₹20</h3>
                <p className="text-muted mb-0">
                  Intraday and F&O
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;