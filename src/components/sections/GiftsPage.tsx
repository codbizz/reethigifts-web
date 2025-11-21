import React, { useState, useEffect } from "react";
import { Navigation } from "../layout/Navigation";
import { useFormPopup } from "../../hooks/useFormPopup";
import FormPopup from "../ui/FormPopup";
import Footer from "./Footer";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation as SwiperNavigation, Pagination } from 'swiper/modules';

interface Product {
  id: number;
  image: string;
  alt: string;
  category: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  items: string[];
}

const GiftsPage: React.FC = () => {
  const { openPopup } = useFormPopup();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getCategoryIcon = (categoryId: string) => {
    const icons: { [key: string]: string } = {
      all: "🎁",
      apparel: "👕",
      tech: "📱",
      drinkware: "☕",
      office: "📝",
      joining: "🎒",
      utility: "🔧",
      seasonal: "🎄",
      anniversary: "🏆",
      awards: "🥇",
      eco: "🌱"
    };
    return icons[categoryId] || "🎁";
  };

  const categories: Category[] = [
    {
      id: "all",
      name: "All Categories",
      description: "Complete collection of corporate gifts",
      items: []
    },
    {
      id: "apparel",
      name: "Apparel & Wearables",
      description: "T-Shirts, Hoodies, Caps & More",
      items: ["T-Shirts", "Hoodies", "Sweatshirts", "Belts", "Wallets", "Caps", "Polo Shirts"]
    },
    {
      id: "tech",
      name: "Mobile & Tech",
      description: "Phone accessories & tech gadgets",
      items: ["Phone Grips", "Phone Covers", "Wireless Chargers", "Power Banks", "Earbuds", "USB Cables"]
    },
    {
      id: "drinkware",
      name: "Drinkware & Mugs",
      description: "Mugs, bottles & drinkware",
      items: ["Standard Mugs", "Travel Mugs", "Ceramic Mugs", "Glass Mugs", "Water Bottles"]
    },
    {
      id: "office",
      name: "Office Supplies",
      description: "Stationery & office essentials",
      items: ["Diaries", "Notebooks", "Pens", "Desk Organisers", "Sticky Notes", "USB Drives", "Calendars"]
    },
    {
      id: "joining",
      name: "Welcome Kits",
      description: "Employee onboarding packages",
      items: ["Employee Welcome Kits", "Onboarding Bags", "Gift Boxes for New Employees"]
    },
    {
      id: "utility",
      name: "Utility Gifts",
      description: "Practical everyday items",
      items: ["Pen Drives", "Water Bottles", "Travel Accessories", "Keychains", "Umbrellas", "Power Banks"]
    },
    {
      id: "seasonal",
      name: "Festive Specials",
      description: "Holiday & seasonal gifts",
      items: ["Candles", "Calendars", "Hampers", "Gift Bags", "Christmas Gifts", "Corporate Santa Kits"]
    },
    {
      id: "anniversary",
      name: "Anniversary Gifts",
      description: "Corporate milestone gifts",
      items: ["Customised Awards", "Engraved Metal Pens", "Premium Clocks", "Milestone Frames", "Conference Kits"]
    },
    {
      id: "awards",
      name: "Award Ceremony",
      description: "Recognition & achievement gifts",
      items: ["Crystal Trophies", "Wooden Awards", "Badge Sets"]
    },
    {
      id: "eco",
      name: "Eco-friendly",
      description: "Sustainable gift options",
      items: ["Seed Paper Notebooks", "Bamboo Pens", "Plantable Items", "Eco Stationery", "Recycled Products"]
    }
  ];

  const allProducts: Product[] = [
    // Joining Kits
    { id: 1, image: "/images/JoiningKitNew4.png", alt: "Premium Welcome Kit", category: "joining" },
    { id: 2, image: "/images/joiningKits1.png", alt: "Employee Starter Pack", category: "joining" },
    { id: 3, image: "/images/JoiningKitNew3.png", alt: "Corporate Welcome Set", category: "joining" },
    { id: 4, image: "/images/JoiningKitNew5.png", alt: "New Hire Gift Box", category: "joining" },
    
    // Bespoke/Premium
    { id: 5, image: "/images/bspok1.png", alt: "Premium Gift Hamper", category: "seasonal" },
    { id: 6, image: "/images/bspok2.png", alt: "Executive Gift Set", category: "anniversary" },
    { id: 7, image: "/images/bspok3.png", alt: "Luxury Corporate Gift", category: "seasonal" },
    { id: 8, image: "/images/bsopk4.png", alt: "Custom Gift Collection", category: "anniversary" },
    
    // Utility & Decor
    { id: 9, image: "/images/U&D1.jpg", alt: "Office Utility Set", category: "utility" },
    { id: 10, image: "/images/U&D2.jpg", alt: "Desk Accessories", category: "office" },
    { id: 11, image: "/images/decor3.png", alt: "Corporate Decor Items", category: "utility" },
    { id: 12, image: "/images/U&D3.jpg", alt: "Premium Office Supplies", category: "office" },
  ];

  const filteredProducts = selectedCategory === "all" 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory);

  // Reset subcategory when category changes
  useEffect(() => {
    setSelectedSubcategory(null);
  }, [selectedCategory]);

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);

  const handleImageClick = (image: string) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#587A33] to-[#4a6b2a] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12">
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-wide"
              style={{ fontFamily: "Alta, sans-serif" }}
            >
              Premium Corporate Gifts
            </h1>
            <p className="text-xl text-white/90 font-light max-w-3xl mx-auto">
              Discover our extensive collection of high-quality corporate gifts, 
              perfect for employee recognition, client appreciation, and brand promotion
            </p>
          </div>
        </div>
      </div>

      {/* Category Slider Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">Browse by Category</h2>
          <div className="relative">
            <Swiper
              modules={[SwiperNavigation, Pagination]}
              spaceBetween={16}
              slidesPerView={1.2}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              pagination={{
                clickable: true,
                bulletClass: 'swiper-pagination-bullet-custom',
                bulletActiveClass: 'swiper-pagination-bullet-active-custom',
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2.5,
                },
                768: {
                  slidesPerView: 3.5,
                },
                1024: {
                  slidesPerView: 4.5,
                },
                1280: {
                  slidesPerView: 5.5,
                },
              }}
              className="category-swiper"
            >
              {categories.map((category) => (
                <SwiperSlide key={category.id}>
                  <button
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full h-40 p-4 rounded-lg text-center transition-all duration-300 flex flex-col justify-center ${
                      selectedCategory === category.id
                        ? "bg-[#587A33] text-white shadow-lg transform scale-105"
                        : "bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg"
                    }`}
                  >
                    <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-2xl">{getCategoryIcon(category.id)}</span>
                    </div>
                    <h3 className="font-semibold mb-2 text-sm">{category.name}</h3>
                    <p className={`text-xs ${selectedCategory === category.id ? 'text-white/80' : 'text-gray-600'}`}>
                      {category.description}
                    </p>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
            
            {/* Custom Navigation Buttons */}
            <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#587A33] rounded-full shadow-lg flex items-center justify-center text-white hover:bg-[#4a6b2a] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#587A33] rounded-full shadow-lg flex items-center justify-center text-white hover:bg-[#4a6b2a] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Selected Category Details */}
      {selectedCategoryData && selectedCategory !== "all" && (
        <div className="bg-white py-8 border-b">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedCategoryData.name}</h2>
              <p className="text-lg text-gray-600 mb-6">{selectedCategoryData.description}</p>
              {selectedCategoryData.items.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedCategoryData.items.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSubcategory(selectedSubcategory === item ? null : item)}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        selectedSubcategory === item
                          ? 'bg-[#587A33] text-white'
                          : 'bg-[#587A33]/10 text-[#587A33] hover:bg-[#587A33]/20'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Products Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          {filteredProducts.length > 0 ? (
            <>
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  {selectedCategory === "all" ? "All Products" : `${selectedCategoryData?.name} Collection`}
                </h2>
                <p className="text-gray-600">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} available
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer"
                    onClick={() => handleImageClick(product.image)}
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100">
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.alt}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            console.log('Image failed to load:', product.image);
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-800 group-hover:text-[#587A33] transition-colors">
                          {product.alt}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {categories.find(cat => cat.id === product.category)?.name}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-600 mb-4">No products found</h3>
              <p className="text-gray-500">Try selecting a different category</p>
            </div>
          )}

          {/* Enquire Button */}
          <div className="flex justify-center mt-16">
            <button
              onClick={openPopup}
              className="bg-[#587A33] text-white px-12 py-4 rounded-lg hover:bg-[#4a6b2a] transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get Custom Quote →
            </button>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Selected product"
              className="max-w-full max-h-full object-contain"
              style={{
                animation: "modalFadeIn 0.3s ease-out"
              }}
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300 transition-colors bg-black/50 rounded-full w-12 h-12 flex items-center justify-center"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <Footer />
      <FormPopup />

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes modalFadeIn {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          .category-swiper .swiper-pagination {
            bottom: -40px;
          }

          .swiper-pagination-bullet-custom {
            width: 8px;
            height: 8px;
            background: #d1d5db;
            opacity: 1;
            margin: 0 4px;
            border-radius: 50%;
            transition: all 0.3s ease;
          }

          .swiper-pagination-bullet-active-custom {
            background: #587A33;
            transform: scale(1.2);
          }
        `
      }} />
    </div>
  );
};

export default GiftsPage;