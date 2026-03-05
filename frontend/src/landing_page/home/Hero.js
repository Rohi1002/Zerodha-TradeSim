// import React from "react";

// function Hero() {
//   return (
//     <div className="container p-5 mb-5">
//       <div className="row text-center">
//         <img src="media/images/homeHero.png" alt="Hero Image"></img>
//         <h1 className="mt-5">Invest in everything</h1>
//         <p>
//           Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.       
//         </p>
//         <button className="p-2 btn btn-primary fs-5 mt-3" style={{width:"40%", margin: "0 auto"}}>
//           Sign up for free
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Hero;

import React from "react";

function Hero() {
  return (
    <div className="container text-center py-5">
      
      <img
        src="media/images/homeHero.png"
        alt="Hero Image"
        className="img-fluid"
      />

      <h1 className="mt-5 fw-semibold">
        Invest in everything
      </h1>

      <p className="text-muted fs-5">
        Online platform to invest in stocks, derivatives, mutual funds,
        ETFs, bonds, and more.
      </p>

      <div className="mt-4">
        <button className="btn btn-primary btn-lg px-5 py-2">
          Sign up for free
        </button>
      </div>

    </div>
  );
}

export default Hero;