// import React from "react";

// function Awards() {
//   return (
//     <div className="container mt-5">
//       <div className="row">
//         <div className="col-6 p-5">
//           <img src="media/images/largestBroker.svg" />
//         </div>
//         <div className="col-6 p-5 mt-5">
//           <h1>Largest stock broker in India</h1>
//           <p className="mb-5">
//             2+ million Zerodha clients contribute to over 15% of all retail
//             order volumes in India daily by trading and investing in:
//           </p>
//           <div className="row">
//             <div className="col-6">
//               <ul>
//                 <li>
//                   <p>Futures and Options</p>
//                 </li>
//                 <li>
//                   <p>Commodity derivatives</p>
//                 </li>
//                 <li>
//                   <p>Currency derivatives</p>
//                 </li>
//               </ul>
//             </div>
//             <div className="col-6">
//               <ul>
//                 <li>
//                   <p>Stocks & IPOs</p>
//                 </li>
//                 <li>
//                   <p>Direct mutual funds</p>
//                 </li>
//                 <li>
//                   <p>Bonds and Govt. Securities</p>
//                 </li>
//               </ul>
//             </div>
//           </div>
//           <img src="media/images/pressLogos.png" style={{ width: "90%" }} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Awards;
import React from "react";

function Awards() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* LEFT IMAGE */}
        <div className="col-12 col-lg-6 text-center mb-4 mb-lg-0">
          <img
            src="media/images/largestBroker.svg"
            alt="Largest Broker"
            className="img-fluid"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-12 col-lg-6">

          <h2 className="fw-semibold mb-4">
            Largest stock broker in India
          </h2>

          <p className="text-muted mb-4">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          {/* Bullet Section */}
          <div className="row">
            <div className="col-12 col-md-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            <div className="col-12 col-md-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>

          {/* Press Logos */}
          <div className="mt-4">
            <img
              src="media/images/pressLogos.png"
              alt="Press Logos"
              className="img-fluid"
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Awards;