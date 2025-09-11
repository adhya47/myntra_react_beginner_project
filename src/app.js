import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Card from "./component/card.js";
import Header from "./component/header.js";
import Footer from "./component/footer.js";
import arr from "./utils/data.js";
function App() {
  let [A, setA] = useState(arr);
  function sortArray() {
    A.sort((a, b) => a.price - b.price);
    setA([...A]);
  }
  function priceabove5000() {
    const B = arr.filter((value) => value.price > 5000);
    setA(B);
  }
  return (
    <>
      <Header />
      <button onClick={sortArray}>Sort By Price</button>
      <button onClick={priceabove5000}>Price above 5000</button>
      <div
        className="middle"
        style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
      >
        {/* <Card cloth="T-shirt" offer="20-80%off" />
        <Card cloth="Jeans" offer="30-80%off"/>
        <Card cloth="pant" offer="50-60%off"/>
        <Card cloth="Kurta" offer="30-80%off"/>
        <Card cloth="Pajama" offer="10-80%off" />
        <Card cloth="T-shirt" offer="20-80%off"/>
        <Card cloth="T-shirt" offer="20-80%off"/>
        <Card cloth="T-shirt" offer="20-80%off"/> */}

        {A.map((value, index) => (
          <Card
            key={index}
            cloth={value.cloth}
            offer={value.Offer}
            price={value.price}
          />
        ))}
      </div>
      <Footer />
    </>
  );
}

// [<Card/>,<Card/>,<Card/>,<Card/>,<Card/>,<Card/>]

const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(<App />);
