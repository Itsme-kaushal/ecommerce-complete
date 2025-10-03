import React from 'react'
import CategoryList from '../components/CategoryList'
import BannerProduct from '../components/BannerProduct'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'

const Home = () => {
  return (
    <div>
      <CategoryList/>
      <BannerProduct/>

      <HorizontalCardProduct category={"earphones"} heading={"Top Earphones"}/>
      <HorizontalCardProduct category={"laptops"} heading={"Popular Laptops"}/>

      <VerticalCardProduct category={"mobiles"} heading={"Mobiles"}/>
      <VerticalCardProduct category={"laptops"} heading={"Laptops"}/>
      <VerticalCardProduct category={"tablets"} heading={"Tablets"}/>
      <VerticalCardProduct category={"televisions"} heading={"Televisions"}/>
      <VerticalCardProduct category={"camera"} heading={"Camera & Photography"}/>
      <VerticalCardProduct category={"earphones"} heading={"Audio & Headphones"}/>
      <VerticalCardProduct category={"gaming"} heading={"Gaming Consoles"}/>
    </div>
  )
}

export default Home