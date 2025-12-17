const products = [
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with A17 Pro chip and titanium design",
    price: 99999,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    stock: 50,
    isOnSale: false
  },
  {
    name: "Samsung Galaxy S24",
    description: "Flagship Android phone with AI features",
    price: 79999,
    originalPrice: 89999,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    stock: 30,
    isOnSale: true,
    discount: 11
  },
  {
    name: "MacBook Pro M3",
    description: "Professional laptop with M3 chip",
    price: 199999,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    stock: 25,
    isOnSale: false
  },
  {
    name: "Dell XPS 13",
    description: "Ultra-portable Windows laptop",
    price: 89999,
    originalPrice: 99999,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    stock: 20,
    isOnSale: true,
    discount: 10
  }
]

const users = [
  {
    name: "John Doe",
    email: "user@electrogadget.com",
    password: "user123",
    role: "user"
  }
]

module.exports = { products, users }