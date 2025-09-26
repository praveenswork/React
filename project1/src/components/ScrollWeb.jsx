// import React, { useEffect, useState } from "react";
// // import spiderWebImage from './assets/spiderweb.png'; // Your web image
// // import spiderImage from './assets/spider.png'; // Your spider image

// const ScrollWeb = () => {
//   const [scrollY, setScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollY(window.scrollY);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <div
//       style={{ height: "200vh", position: "relative", background: "#87CEEB" }}
//     >
//       {" "}
//       {/* Light blue background */}
//       {/* Spider Web Effect */}
//       <div
//         style={{
//           position: "fixed",
//           top: 0,
//           right: 0,
//           width: "200px", // Width of the web
//           height: "200px", // Height of the web
//           backgroundImage: `url("src/assets/spiderweb.png")`, // Use the imported image
//           backgroundSize: "contain",
//           backgroundRepeat: "repeat",
//           backgroundPosition: "center",
//           transform: `translateY(${scrollY / 2}px)`, // Moves the web image down as you scroll
//           transition: "transform 0.1s linear",
//         }}
//       ></div>
//       {/* Spider Image */}
//       <img
//         src={"src/assets/spiderweb.png"} // Use the imported spider image
//         alt="Spider"
//         style={{
//           position: "fixed",
//           top: `${scrollY}px`, // Spider position follows the scroll
//           right: "5%", // Adjust this to align the spider with the web
//           width: "50px", // Adjust size as needed
//           height: "50px", // Adjust size as needed
//           transition: "top 0.1s linear",
//         }}
//       />
//       {/* Content to scroll */}
//       <div style={{ textAlign: "center", padding: "50px" }}>
//         <h1>Scroll Down</h1>
//         <p>Watch the spider and its web fall as you scroll!</p>
//         <p style={{ marginTop: "200vh" }}>You've reached the end!</p>
//       </div>
//     </div>
//   );
// };

// export default ScrollWeb;

import React, { useEffect, useState } from "react";

const SrollWeb = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{ height: "200vh", position: "relative", background: "#87CEEB" }}
    >
      {" "}
      {/* Light blue background */}
      {/* Spider Web Image */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: "5%",
          width: "50px", // Width of the web
          height: `${scrollY}px`, // Height of the web increases as you scroll
          backgroundImage: 'url("src/assets/spiderweb.png")', // Replace with your web image URL
          backgroundRepeat: "repeat-y", // Repeat the image vertically
          backgroundSize: "contain", // Ensure the image scales correctly
          transition: "height 0.1s linear",
        }}
      ></div>
      {/* Spider Image */}
      <img
        src="src/assets/spiderweb.png" // Replace with your spider image URL
        alt="Spider"
        style={{
          position: "fixed",
          top: `${scrollY}px`, // Spider position follows the scroll
          right: "5%", // Adjust this to align the spider with the web
          width: "50px", // Adjust size as needed
          height: "50px", // Adjust size as needed
          transition: "top 0.1s linear",
        }}
      />
      {/* Content to scroll */}
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h1>Scroll Down</h1>
        <p>Watch the spider and its web fall as you scroll!</p>
        <p style={{ marginTop: "200vh" }}>You've reached the end!</p>
      </div>
    </div>
  );
};

export default SrollWeb;
