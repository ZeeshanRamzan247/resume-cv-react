import React from "react";
import "./Navbar.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Navbar() {

  const downloadPDF = () => {
    const cv = document.getElementById("cv-root"); // Pure CV section ka parent id// download for cv

    html2canvas(cv, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Zeeshan_Ramzan_CV.pdf");
    });
  };

  return (
    <header className="cv-header">
      <div className="left-section">
        <h1 className="name">Zeeshan Ramzan</h1>
         <h1 className="id">F2020266140</h1>
        <p className="title">WEB DESIGNER</p>
      </div>

      <div className="right-section">
        <button className="download-btn" onClick={downloadPDF}>
          Download PDF
        </button>
        <a href="mailto:name@yourdomain.com" className="email">
          chzeeshanramzan@gmail.com
        </a>
        <p className="phone">0302-4377746</p>
      </div>
    </header>
  );
}
