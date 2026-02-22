import React from "react";

const Card = (props) => {

  console.log(props.title);
  return (
    
      <div className="card">
        <div className="top">
          <img
            src={props.img}
            alt="brandLogo"
          />
        </div>
        <div className="content">
          <h1>{props.title}</h1>
          <p>{props.descr}</p>
          <p><b>Product:</b> {props.productType}</p>
          <p><b>Price:</b> ₹{props.price}</p>
        </div>
        <div className="bottom">
          <button>Add to Cart</button>
        </div>
      </div> 
  );
};

export default Card;
