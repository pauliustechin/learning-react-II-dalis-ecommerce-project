import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../components/Header";
// import { products } from "../../starting-code/data/products";
import "./HomePage.css";

export function HomePage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // // pasiimti data is backend naudojam fetch
  // fetch("http://localhost:3000/api/products").then((response) => {
  //   // response neduoda data, taciau yra .json metodas, bet jis taip pat asynchronous.
  //   // console.log(response);
  //   // todel su respone.json() vel naudojam .then()
  //   // console.log(response.json());
  //   response.json().then((data) => {
  //       console.log(data);
  //   });
  // });

  // svaresniam kodui naudojam npm axios package.
  // kad response butu uzkrautas tik viena karta, naudojam useEffect
  // o ne kiekviena karta kai renderinamas homepage
  useEffect(() => {
    // jei nenorime kiekviena karta rasyti http://localhost:3000/
    // einam i vite.config.js ir darom server proxy configuration
    // t.y. jei url prasideda /api, tai automatiškai eina i localhost:3000 >>>
    //     server: {
    //   proxy: {
    //     '/api': {
    //       target: 'http://localhost:3000'
    //     }
    //   }
    // }
    // TADA vietoje:
    // axios.get("http://localhost:3000/api/products").then((response) => {
    // UZTENKA:
    axios.get("/api/products").then((response) => {
      // console.log(response.data);
      setProducts(response.data);
    });
    // empty dependency array [] reiskias, kad useEffect runs tik viena kartą.

    axios.get("/api/cart-items").then((response) => {
      setCart(response.data);
    });
  }, []);

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="/home-favicon.png" />
      <title>Ecommerce project</title>

      <Header cart={cart} />

      {/* naudojam Header elementa vietoje: */}
      {/* <div className="header">
        <div className="left-section">
          <Link href="/" className="header-link">
            <img className="logo" src="images/logo-white.png" />
            <img className="mobile-logo" src="images/mobile-logo-white.png" />
          </Link>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search" />

          <button className="search-button">
            <img className="search-icon" src="images/icons/search-icon.png" />
          </button>
        </div>

        <div className="right-section">
          <Link className="orders-link header-link" href="/orders">
            <span className="orders-text">Orders</span>
          </Link>

          <Link className="cart-link header-link" href="/checkout">
            <img className="cart-icon" src="images/icons/cart-icon.png" />
            <div className="cart-quantity">3</div>
            <div className="cart-text">Cart</div>
          </Link>
        </div>
      </div> */}

      <div className="home-page">
        <div className="products-grid">
          {products.map((product) => {
            return (
              // KAI NAUDOJAM .map reikia būtinai nurodyti key, kad būtų galima track changes.
              // siuo atveju key = product.id
              <div key={product.id} className="product-container">
                <div className="product-image-container">
                  <img className="product-image" src={product.image} />
                </div>

                <div className="product-name limit-text-to-2-lines">
                  {product.name}
                </div>

                <div className="product-rating-container">
                  <img
                    className="product-rating-stars"
                    src={`images/ratings/rating-${
                      product.rating.start * 10
                    }.png`}
                  />
                  <div className="product-rating-count link-primary">
                    {product.rating.count}
                  </div>
                </div>

                <div className="product-price">
                  ${(product.priceCents / 100).toFixed(2)}
                </div>

                <div className="product-quantity-container">
                  <select>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                </div>

                <div className="product-spacer"></div>

                <div className="added-to-cart">
                  <img src="images/icons/checkmark.png" />
                  Added
                </div>

                <button className="add-to-cart-button button-primary">
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
