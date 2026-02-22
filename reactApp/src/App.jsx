import React from 'react'
import Card from './components/Card'


const App = () => {
  

    const footwearProducts = [
  {
    img: "https://images.unsplash.com/photo-1528701800489-20be3c39ea59",
    title: "Urban Runner Sneakers",
    descr: "Lightweight breathable sneakers designed for daily running and casual wear.",
    productType: "Premium",
    price: 3499
  },
  {
    img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
    title: "Classic Leather Formal Shoes",
    descr: "Genuine leather formal shoes with cushioned sole for all-day comfort.",
    productType: "Premium",
    price: 4999
  },
  {
    img: "https://images.unsplash.com/photo-1584735175097-719d848f8449",
    title: "Street Style High-Top Sneakers",
    descr: "Trendy high-top sneakers with durable rubber sole.",
    productType: "Standard",
    price: 2899
  },
  {
    img: "https://images.unsplash.com/photo-1618354691438-25bc04584c23",
    title: "Athletic Training Shoes",
    descr: "Designed for gym workouts and high-intensity training sessions.",
    productType: "Premium",
    price: 3799
  },
  {
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a",
    title: "Comfort Slip-On Loafers",
    descr: "Easy slip-on loafers with soft inner lining for daily wear.",
    productType: "Standard",
    price: 2299
  },
  {
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    title: "Air Cushion Sports Shoes",
    descr: "Shock-absorbing sole with breathable mesh upper.",
    productType: "Premium",
    price: 4199
  },
  {
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
    title: "Minimal White Sneakers",
    descr: "Clean minimal design suitable for casual and semi-formal outfits.",
    productType: "Standard",
    price: 2599
  },
  {
    img: "https://images.unsplash.com/photo-1562183241-b937e95585b6",
    title: "Rugged Hiking Boots",
    descr: "High-ankle boots with strong grip, ideal for outdoor adventures.",
    productType: "Premium",
    price: 5499
  },
  {
    img: "https://images.unsplash.com/photo-1618677366787-9727aacca7ea",
    title: "Canvas Casual Shoes",
    descr: "Lightweight canvas shoes for everyday comfort.",
    productType: "Budget",
    price: 1799
  },
  {
    img: "https://images.unsplash.com/photo-1605408499391-6368c628ef42",
    title: "Performance Running Shoes",
    descr: "Engineered for long-distance running with enhanced grip.",
    productType: "Premium",
    price: 4599
  },
  {
    img: "https://images.unsplash.com/photo-1588361861040-ac9b1018f6d5",
    title: "Office Wear Derby Shoes",
    descr: "Elegant derby shoes perfect for corporate and formal events.",
    productType: "Premium",
    price: 4899
  },
  {
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
    title: "Daily Wear Sandals",
    descr: "Comfort-focused sandals with adjustable straps.",
    productType: "Budget",
    price: 1299
  },
  {
    img: "https://images.unsplash.com/photo-1606813902784-8e6a5c9f0b7b",
    title: "Gym Cross-Training Shoes",
    descr: "Stable sole designed for strength and agility workouts.",
    productType: "Standard",
    price: 3099
  },
  {
    img: "https://images.unsplash.com/photo-1521093470118-4c84a1c4b93d",
    title: "Luxury Leather Boots",
    descr: "Premium leather boots with refined stitching and comfort fit.",
    productType: "Luxury",
    price: 6999
  },
  {
    img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6",
    title: "Everyday Walking Shoes",
    descr: "Soft sole and breathable design for long walking hours.",
    productType: "Standard",
    price: 2499
  }
];
return (

    <div className="cards-container">
      {footwearProducts.map((product, index) => (
        <Card
          key={index}
          img={product.img}
          title={product.title}
          descr={product.descr }
          productType={product.productType}
          price={product.price}
        />
      ))}
    </div>
  )
}
export default App