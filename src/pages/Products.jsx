import React, { useState } from "react";

function Products() {
  const products = [
  {
    id: 1,
    name: "Apple Watch Series 9",
    price: 41900,
    desc: "Advanced smartwatch with health tracking, ECG, blood oxygen monitoring, and seamless iPhone integration.",
    img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6530/6530604_sd.jpg"
  },
  {
    id: 2,
    name: "Samsung Galaxy Watch 6",
    price: 29999,
    desc: "Premium Android smartwatch with AMOLED display, fitness tracking, and long battery life.",
    img: "https://tse1.mm.bing.net/th/id/OIP.0OwSJr6lmF4MeyqvIXU8EQHaJI?w=152&h=187&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
  },
  {
    id: 3,
    name: "Noise ColorFit Ultra 3",
    price: 4999,
    desc: "Affordable smartwatch with AMOLED display, Bluetooth calling, and multiple sports modes.",
    img: "https://tse2.mm.bing.net/th/id/OIP.x3oJIeZ4WrSVN4KpOnmsDgHaHa?w=155&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
  },
  {
    id: 4,
    name: "boAt Wave Call 2",
    price: 1999,
    desc: "Budget-friendly smartwatch with Bluetooth calling, heart rate monitoring, and sleek design.",
    img: "https://www.boat-lifestyle.com/cdn/shop/files/Artboard10_7df5884a-f86d-44b0-8424-d8837edda55c_1000x.png?v=1734589046"
  },
  {
    id: 5,
    name: "Fire-Boltt Phoenix Pro",
    price: 2499,
    desc: "Stylish smartwatch featuring Bluetooth calling, fitness tracking, and HD display.",
    img: "https://m.media-amazon.com/images/I/61hHp8WaBVL._SL1500_.jpg"
  },
  {
    id: 6,
    name: "Titan Neo Analog Watch",
    price: 3295,
    desc: "Classic analog watch with elegant design, perfect for formal and daily wear.",
    img: "https://m.media-amazon.com/images/I/719wzn0TOlL._UY741_.jpg"
  },
  {
    id: 7,
    name: "Fastrack Reflex Play",
    price: 6495,
    desc: "Sporty smartwatch with touchscreen display, fitness tracking, and trendy look.",
    img: "https://tse2.mm.bing.net/th/id/OIP.HyakLwqIOAVZOq0ux3aCZQAAAA?w=120&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
  },
  {
    id: 8,
    name: "Casio G-Shock GA-2100",
    price: 8995,
    desc: "Rugged and durable shock-resistant watch with iconic G-Shock toughness.",
    img: "https://tse4.mm.bing.net/th/id/OIP.O1mS1GC4HZKUaAQ3vhb1RQAAAA?w=355&h=192&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
  },
  {
    id: 9,
    name: "Fossil Grant Chronograph",
    price: 11995,
    desc: "Luxury chronograph watch with premium leather strap and classic dial design.",
    img: "https://fossil.scene7.com/is/image/FossilPartners/FS4813_main?$sfcc_fos_large$"
  },
  {
    id: 10,
    name: "Timex Expedition Scout",
    price: 4497,
    desc: "Outdoor-inspired analog watch with durable build and luminous hands.",
    img: "https://media.endclothing.com/media/f_auto,q_auto:eco,w_1600/prodmedia/media/catalog/product/1/9/19-09-2016_timex_tw4b07000_tc_1.jpg"
  },
  {
    id: 11,
    name: "Huawei Watch GT 3",
    price: 18999,
    desc: "Premium smartwatch with long battery life, health tracking, and elegant design.",
    img: "https://tse3.mm.bing.net/th/id/OIP.M3HPu41fK_fsbkIk9w0wPQHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 12,
    name: "Diesel Mega Chief Analog",
    price: 13495,
    desc: "Bold and stylish analog watch with oversized dial and premium build quality.",
    img: "https://tse1.mm.bing.net/th/id/OIP.xDphktW9TXFSgdUTaNXyeAHaHa?cb=ucfimg2&pid=ImgDet&ucfimg=1&w=187&h=187&c=7&dpr=1.3&o=7&rm=3"
  }
];


  const [cart, setCart] = useState([]);
  const [paymentStatus, setPaymentStatus] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = () => {
    if (cart.length === 0) return;
    setPaymentStatus(`✅ Payment of ₹${totalPrice} successful!`);
    setCart([]);
  };

  return (
    <>
      <style>{`
        .products {
          padding: 40px 8%;
          background: #f4f6f8;
          font-family: Arial, sans-serif;
        }

        .products h1 {
          text-align: center;
          margin-bottom: 30px;
          color: #222;
        }

        .product-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
        }

        .product-card {
          background: #fff;
          border-radius: 12px;
          padding: 15px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }

        .product-card:hover {
          transform: translateY(-6px);
        }

        .product-card img {
          width: 100%;
          height: 200px;
          object-fit: contain;
          margin-bottom: 10px;
        }

        .product-card h3 {
          font-size: 18px;
          margin: 8px 0;
        }

        .price {
          color:#8b2dbbff;
          font-weight: bold;
          font-size: 16px;
        }

        .desc {
          font-size: 14px;
          color: #555;
          margin-bottom: 10px;
        }

        .product-card button {
          width: 100%;
          padding: 10px;
          background:#8b2dbbff;
          color: #fff;
          border: none;
          border-radius: 20px;
          cursor: pointer;
          font-weight: bold;
        }

        .product-card button:hover {
          background: #8b2dbbff;
        }

        .cart-summary {
          margin-top: 40px;
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .cart-summary h2 {
          margin-bottom: 10px;
        }

        .cart-summary button {
          margin-top: 10px;
          padding: 10px 25px;
          background: #28a745;
          color: #fff;
          border: none;
          border-radius: 20px;
          font-size: 16px;
          cursor: pointer;
        }

        .cart-summary button:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .payment-status {
          margin-top: 15px;
          color: green;
          font-weight: bold;
        }
      `}</style>

      <div className="products">
        <h1>Our Products</h1>

        <div className="product-list">
          {products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <p className="desc">{item.desc}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Cart Summary</h2>
          <p>Total Items: {cart.length}</p>
          <p>Total Price: ₹{totalPrice}</p>
          <button onClick={handlePayment} disabled={cart.length === 0}>
            Pay Now
          </button>
          {paymentStatus && <p className="payment-status">{paymentStatus}</p>}
        </div>
      </div>
    </>
  );
}

export default Products;
