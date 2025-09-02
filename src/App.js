import React, { useState, useEffect } from 'react';
import './App.css';

const topRatedRestaurants = [
  { id: 1, name: 'Domino\'s Pizza', rating: 4.4, time: '20-25 mins', price: 99, freeDelivery: true, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 2, name: 'McDonald\'s', rating: 4.5, time: '10-15 mins', price: 99, freeDelivery: true, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=2230&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 3, name: 'Keventers', rating: 4.4, time: '15-20 mins', price: 69, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2969&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 4, name: 'Burger King', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://plus.unsplash.com/premium_photo-1683655058728-415f4f2674bf?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 5, name: 'Starbucks', rating: 4.6, time: '10 mins', price: 199, image: 'https://images.unsplash.com/photo-1577215451400-f207c63e30be?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 6, name: 'VarieTEA Chai Masti & More', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/2/20750762/9a1a030fb94ce85e54c1824871113af3_featured_v2.jpg?output-format=webp' },
  { id: 7, name: 'KA Pakodeez', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/5/19106595/1a4109b017bfb31604ed1b15ae891c49_featured_v2.jpg?output-format=webp' },
  { id: 8, name: 'Balan Dosa', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/2/111882/edd9766600432e44eadc2cdcf8f10390_featured_v2.jpg?output-format=webp' },
  { id: 9, name: 'Swati Snacks', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/5/110395/d0840a318bb9487f30a4f1c8b359317a_featured_v2.jpg' },
  { id: 10, name: 'Stick With It', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/0/18571050/2d7a681877717d864ffba06a6c408fa7_featured_v2.jpg' },
  { id: 11, name: 'Sams Pizza', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/chains/7/113747/2167d85a67e8370cf574e017d83b9da9_featured_v2.jpg' },
  { id: 12, name: 'The Poutinerie', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/5/18728005/d92fff7ff782638a78791683f4d97c50_featured_v2.jpg' },
  { id: 13, name: 'The Shake Maker', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/chains/2/113192/9366a89e8351f19288520bd7029b9480_featured_v2.jpg' },
];

const restaurantsToExplore = [
  { id: 1, name: 'Wow! Momo', rating: 4.6, time: '35-40 mins', price: 89, freeDelivery: true, description: 'Tibetan, Healthy Food, Asian, Chinese...', image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 2, name: 'The Belgian Waffle Co.', rating: 4.6, time: '20-25 mins', price: 99, description: 'Waffles, Desserts, Ice Cream, Beverages', image: 'https://plus.unsplash.com/premium_photo-1664478298438-360c93ff1e51?q=80&w=1760&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 3, name: 'Kaffa Coffee Roasters', rating: 4.1, time: '20-25 mins', price: 99, freeDelivery: true, description: 'Cafe, Continental, Desserts, Beverages', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 4, name: 'Wow! Momo', rating: 4.6, time: '30-35 mins', price: 99, image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 5, name: 'Starbucks', rating: 4.6, time: '10 mins', price: 199, image: 'https://images.unsplash.com/photo-1577215451400-f207c63e30be?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 6, name: 'VarieTEA Chai Masti & More', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/2/20750762/9a1a030fb94ce85e54c1824871113af3_featured_v2.jpg?output-format=webp' },
  { id: 9, name: 'Swati Snacks', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/5/110395/d0840a318bb9487f30a4f1c8b359317a_featured_v2.jpg' },
  { id: 8, name: 'Balan Dosa', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/2/111882/edd9766600432e44eadc2cdcf8f10390_featured_v2.jpg?output-format=webp' },
  { id: 7, name: 'KA Pakodeez', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/5/19106595/1a4109b017bfb31604ed1b15ae891c49_featured_v2.jpg?output-format=webp' },
  { id: 10, name: 'Stick With It', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/0/18571050/2d7a681877717d864ffba06a6c408fa7_featured_v2.jpg' },
  { id: 12, name: 'The Poutinerie', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/5/18728005/d92fff7ff782638a78791683f4d97c50_featured_v2.jpg' },
  { id: 13, name: 'The Shake Maker', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/chains/2/113192/9366a89e8351f19288520bd7029b9480_featured_v2.jpg' },
  { id: 11, name: 'Sams Pizza', rating: 4.2, time: '25-30 mins', price: 89, image: 'https://b.zmtcdn.com/data/pictures/chains/7/113747/2167d85a67e8370cf574e017d83b9da9_featured_v2.jpg' },
];

const categories = [
  { name: 'Cakes & Desserts', image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=1403&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Pizzas', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1381&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=3092&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Paratha', image: 'https://images.unsplash.com/photo-1683533761804-5fc12be0f684?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Gift Hampers', image: 'https://images.unsplash.com/photo-1508899203029-1c9eb493c9bd?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'North Indian', image: 'https://plus.unsplash.com/premium_photo-1675727579542-ad785e1cee41?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Burgers', image: 'https://plus.unsplash.com/premium_photo-1683619761468-b06992704398?q=80&w=965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1410&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="star-rating">
      {[...Array(fullStars)].map((_, i) => <span key={`full-${i}`} className="star filled">★</span>)}
      {halfStar && <span className="star half">★</span>}
      {[...Array(emptyStars)].map((_, i) => <span key={`empty-${i}`} className="star empty">★</span>)}
    </div>
  );
};

const RestaurantCard = ({ restaurant }) => (
  <div className="restaurant-card">
    <div className="card-image-container">
      <img src={restaurant.image} alt={restaurant.name} className="card-image" />
      {restaurant.freeDelivery && <div className="free-delivery-badge">Free Delivery</div>}
    </div>
    <div className="card-content">
      <div className="flex-between">
        <h3 className="card-title">{restaurant.name}</h3>
        <span className="rating-badge">{restaurant.rating} <span className="star">★</span></span>
      </div>
      <div className="flex-between card-details">
        <p className="card-time">{restaurant.time}</p>
        <p className="card-price">₹{restaurant.price} for one</p>
      </div>
      {restaurant.description && <p className="card-description">{restaurant.description}</p>}
    </div>
  </div>
);

// Main App Component
const App = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const offers = [
    { id: 1, image: "https://b.zmtcdn.com/data/o2_assets/e067a1cf0d3fe27b366402b98b994e9f1716296909.png" },
    { id: 2, image: "https://b.zmtcdn.com/data/o2_assets/e067a1cf0d3fe27b366402b98b994e9f1716296909.png" },
    { id: 3, image: "https://b.zmtcdn.com/data/o2_assets/e067a1cf0d3fe27b366402b98b994e9f1716296909.png" },
  ];

  const handleScroll = (event) => {
    const scrollLeft = event.target.scrollLeft;
    const itemWidth = event.target.firstChild.offsetWidth;
    const newIndex = Math.round(scrollLeft / itemWidth);
    setActiveSlide(newIndex);
  };

  return (
    <div className="app-container">

      <div className="header">
        <div className="top-bar">
          <div className="location-info">
            <span className="icon">🏠</span>
            <div>
              <h1>Home</h1>
              <p>Gauraun Boys Hostel, 132 Feet Ring Rd...</p>
            </div>
          </div>
          <div>
            <span className="icon">🛒 CART</span>
          </div>
        </div>
        <div className="search-bar">
          <span className="icon">🔍</span>
          <input type="text" placeholder="Search for 'Christmas Special'" />
          <span className="icon">🎤</span>
        </div>
      </div>
      
      <div className="christmas-banner">
        <img src="https://media.licdn.com/dms/image/v2/D5616AQEDPr01UcBvnA/profile-displaybackgroundimage-shrink_200_800/profile-displaybackgroundimage-shrink_200_800/0/1703228975095?e=2147483647&v=beta&t=keh4q7DuUF1Z8aub05g36gHxJ2wZxK-N_LVnhJx8j1U" alt="Christmas" className="christmas-image" />
      </div>

      <div className="christmas-section">
        <h2>Merry Christmas</h2>
        <p>Flat ₹200 OFF</p>
        <button className="order-button">Order Now</button>
      </div>

      <div className="offers-carousel" onScroll={handleScroll}>
        {offers.map((offer, index) => (
          <div key={offer.id} className="carousel-slide">
            <img src={offer.image} alt={`Offer ${index + 1}`} />
          </div>
        ))}
      </div>
      <div className="carousel-pagination">
        {offers.map((_, index) => (
          <div
            key={index}
            className={`pagination-bullet ${index === activeSlide ? 'active' : ''}`}
          ></div>
        ))}
      </div>
      
      <h2 className="section-header">GAURANG, WHAT'S ON YOUR MIND?</h2>
      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div key={index} className="category-item">
            <img src={cat.image} alt={cat.name} />
            <span>{cat.name}</span>
          </div>
        ))}
      </div>

      <h2 className="section-header">TOP RATED NEAR YOU</h2>
      <div className="restaurant-list horizontal-scroll">
        {topRatedRestaurants.map(restaurant => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>

      <div className="spacer" />

      <div className="filter-bar">
        <button className="filter-button">
          <span>⚙️</span> Filter
        </button>
        <button className="filter-button">
          <span>⇅</span> Sort by
        </button>
        <button className="filter-button">
          <span className="icon">⏱️</span> 10 Mins Delivery
        </button>
        <button className="filter-button">
          <span>🍽️</span> Cuisines
        </button>
      </div>

      <div className="christmas-offer">
        <h2>Christmas Special</h2>
        <p>Enjoy exclusive Christmas offers on your favorite meals!</p>
        <button className="order-button">Explore Offers</button>
      </div>
      
      <h2 className="section-header">Top 2296 restaurants to explore</h2>
      <div className="restaurant-list">
        {restaurantsToExplore.map(restaurant => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>

      <div className="footer">
        <p>© 2024 Trakky. All rights reserved.</p>
      </div>
    </div>
  );
};

export default App;
