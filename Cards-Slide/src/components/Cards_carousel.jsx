import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Cards_carousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    className: "center",
    centerMode: true,
    centerPadding: "60px",
  };
  return (
    <>
      <div className="main-container  w-3/4 m-auto">
        <div className="mt-20">
          <Slider {...settings}>
            {data.map((d) => (
              <div className="bg-white h-[450px] text-black rounded-xl">
                <div className="img-container h-52 rounded-t-xl bg-green-500 flex justify-center items-center">
                  <img
                    src={d.img}
                    alt="image"
                    className=" h-44 w-44 rounded-full"
                  />
                </div>

                <div className="details-container flex flex-col justify-center items-center gap-4 p-4 ">
                  <h3 className="name text-xl font-semibold">{d.name}</h3>
                  <p className="details ">{d.details} </p>
                  <button className="bg-green-500 text-white text-lg px-6 py-1 rounded-xl">
                    Read more
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
};

const data = [
  {
    name: "A",
    img: "https://picsum.photos/200?random=1",
    details: "details about the person to enter deatils in details box",
  },
  {
    name: "B",
    img: "https://picsum.photos/200?random=2",
    details: "details about the person to enter deatils in details box",
  },
  {
    name: "x",
    img: "https://picsum.photos/200?random=3",
    details: "details about the person to enter deatils in details box",
  },
  {
    name: "Z",
    img: "https://picsum.photos/200?random=4",
    details: "details about the person to enter deatils in details box",
  },
  ,
];
export default Cards_carousel;
