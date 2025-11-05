import React from "react";
import LatestProducts from "../LatestProducts/LatestProducts";

const latestProductsPromise = fetch(
  "https://smart-deals-server-part2.vercel.app/latest-products"
).then((res) => res.json());
const Home = () => {
  return (
    <div>
      <h3 className="bg-primary">this is home</h3>
      <LatestProducts
        latestProductsPromise={latestProductsPromise}
      ></LatestProducts>
    </div>
  );
};

export default Home;
