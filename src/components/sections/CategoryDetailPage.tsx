import React, { useState, useEffect } from "react";
import { Navigation } from "../layout/Navigation";
import { useFormPopup } from "../../hooks/useFormPopup";
import FormPopup from "../ui/FormPopup";

interface Product {
  id: number;
  image: string;
  alt: string;
  category: string;
}

const CategoryDetailPage: React.FC = () => {
  const { openPopup } = useFormPopup();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "joining", name: "Joining Kits & Bags" },
    { id: "bespoke", name: "Bespoke Gift Hampers" },
    { id: "utility", name: "Utility & Decor" },
  ];

  const allProducts: Product[] = [
    // Joining Kits
    { id: 1, image: "/images/JoiningKitNew4.png", alt: "Joining Kit 1", category: "joining" },
    { id: 2, image: "/images/joiningKits1.png", alt: "Joining Kit 2", category: "joining" },
    { id: 3, image: "/images/JoiningKitNew3.png", alt: "Joining Kit 3", category: "joining" },
    { id: 4, image: "/images/JoiningKitNew5.png", alt: "Joining Kit 4", category: "joining" },
    
    // Bespoke
    { id: 5, image: "/images/bspok1.png", alt: "Bespoke Gift Hamper 1", category: "bespoke" },
    { id: 6, image: "/images/bspok2.png", alt: "Bespoke Gift Hamper 2", category: "bespoke" },
    { id: 7, image: "/images/bspok3.png", alt: "Bespoke Gift Hamper 3", category: "bespoke" },
    { id: 8, image: "/images/bsopk4.png", alt: "Bespoke Gift Hamper 4", category: "bespoke" },
    
    // Utility
    { id: 9, image: "/images/U&D1.jpg", alt: "Utility & Decor 1", category: "utility" },
    { id: 10, image: "/images/U&D2.jpg", alt: "Utility & Decor 2", category: "utility" },
    { id: 11, image: "/images/decor3.png", alt: "Utility & Decor 3", category: "utility" },
    { id: 12, image: "/images/U&D3.jpg", alt: "Utility & Decor 4", category: "utility" },
  ];

  const filteredProducts = selectedCategory === "all" 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory);

  const handleImageClick = (image: string) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Header Section with Light Green Background */}
      <div className="bg-[#d7debe] pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12">
            <h3
              className="cursor-pointer text-2xl md:text-3xl md:font-bold text-[#2c3e2d] mb-2 tracking-wide uppercase hover:underline"
              style={{ fontFamily: "Alta, sans-serif" }}
            >
              Our Collections
            </h3>
            <p className="text-lg text-neutral-600 font-light">
              Explore our complete range of premium gift collections
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-[#587A33] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          {/* Products Grid */}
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
                <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      console.log('Image failed to load:', product.image);
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Enquire Button */}
          <div className="flex justify-center mt-16" style={{marginTop:"50px"}}>
            <button
              onClick={openPopup}
              className="bg-[#587A33] text-white px-8 py-4 rounded-lg hover:bg-[#4a6b2a] transition-colors duration-300 text-lg font-medium"
            >
              ENQUIRE NOW →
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
              className="max-w-full max-h-full object-contain animate-pulse"
              style={{
                animation: "modalFadeIn 0.3s ease-out"
              }}
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300 transition-colors"
            >
              ×
            </button>
          </div>
        </div>
      )}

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
        `
      }} />
    </div>
  );
};

export default CategoryDetailPage;