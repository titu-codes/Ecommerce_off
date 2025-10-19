import React from 'react'
import './NewArvls.css'
import p1 from "../images/p1.webp"
import p2 from "../images/p2.webp"
import p3 from "../images/p3.webp"
import p4 from "../images/p4.avif"
import p5 from "../images/p5.webp"
import p6 from "../images/p6.jpeg"
import p7 from "../images/p7.webp"
import p8 from "../images/p8.webp"

const NewArvls = () => {
  return (
    <>
      <div className='arrive'>
        <h2><hr /> NEW ARRIVALS <hr /></h2>
      </div>
      <div className="product_box">
        <div className="box">
          <img src={p1} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>

      <div className="product_box">
        <div className="box">
          <img src={p2} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


      <div className="product_box">
        <div className="box">
          <img src={p3} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


      <div className="product_box">
        <div className="box">
          <img src={p4} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


      <div className="product_box">
        <div className="box">
          <img src={p5} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


      <div className="product_box">
        <div className="box">
          <img src={p6} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


      <div className="product_box">
        <div className="box">
          <img src={p7} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


      <div className="product_box">
        <div className="box">
          <img src={p8} alt="" />
          <div className="desc">

            <p className="para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
            <p className="price">Rs 499.00<span>Rs 999</span></p>
          </div>
        </div>
      </div>


    </>
  )
}

export default NewArvls
