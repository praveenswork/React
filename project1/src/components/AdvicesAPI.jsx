import React, { useEffect, useState } from "react";
import "../Advice.css";

const AdvicesAPI = () => {
  const [advice, setAdvice] = useState("Advice Here");
  const [count, setCount] = useState(0);

  async function getAdvice() {
    const resp = await fetch("https://api.adviceslip.com/advice");
    const data = await resp.json();
    setAdvice(data.slip.advice);
    setCount((c) => c + 1);
    console.log(data.slip.advice);
  }
  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <>
      <div className="rounded-xl bg-white w-80 p-6 fixed shadow-lg text-center space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">{advice}</h3>

        <button
          className=" bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300 w-full "
          onClick={getAdvice}
        >
          Get Adice
        </button>
        <p text-sm text-gray-600r>
          You have read <b>{count}</b> pices of advise
        </p>
      </div>
    </>
  );
};

export default AdvicesAPI;
