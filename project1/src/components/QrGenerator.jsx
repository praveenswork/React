import React, { useState } from "react";

const QrGenerator = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrdata, setQrdata] = useState("");
  const [qrsize, setQrsize] = useState("");

  async function generateQrCode() {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(
        qrdata
      )}`;
      setImg(url);
    } catch (error) {
      console.error("Error Generating QR code", error);
    } finally {
      setLoading(false);
    }
    // setImg("../src/assets/lion.jpg");
  }

  function downlodeQrCode() {
    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        console.error("error in downlode QR ", error);
      });
  }
  return (
    <>
      <div className="qr-main-container">
        <h1>QR CODE GENERATOR</h1>
        {loading && <p>Please wait...</p>}
        {img && <img src={img} alt="Enter valid link" className="qr-image" />}
        <label htmlFor="dataforQR">Data for QR code </label>
        <input
          type="text"
          placeholder="Enter your link"
          // value={qrdata}
          onChange={(e) => setQrdata(e.target.value)}
        />
        <label htmlFor="ImageSize">Image Size (eg.150)</label>
        <input
          type="text"
          id="SizeInput"
          placeholder="image size"
          // value={qrsize}
          onChange={(e) => setQrsize(e.target.value)}
        />
        <div>
          <button
            className="generate-qr"
            onClick={generateQrCode}
            disabled={loading}
          >
            Generate QR
          </button>
          <button className="downlode-qr" onClick={downlodeQrCode}>
            Downlode QR
          </button>
        </div>
      </div>
    </>
  );
};

export default QrGenerator;
