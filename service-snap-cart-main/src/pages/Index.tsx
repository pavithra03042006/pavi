import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import CategoryFilter from "@/components/CategoryFilter";
import ServiceCard from "@/components/ServiceCard";
import { services, categories } from "@/data/services";
import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const { cart, addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredServices = selectedCategory === "All" 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const handleViewCart = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty", {
        description: "Please add some services before proceeding.",
      });
      return;
    }
    navigate("/booking", { state: { cart } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cart.length} />
      
      <main className="container mx-auto px-4 py-6">
        <HeroCarousel />
        
        <div className="mt-8 mb-4">
          <h2 className="text-2xl font-bold mb-4">Our Services</h2>
          <CategoryFilter 
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        <div className="grid gap-4">
          {filteredServices.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service}
              onAdd={addToCart}
            />
          ))}
        </div>

        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 shadow-lg">
            <div className="container mx-auto flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} items in cart
                </p>
                <p className="text-lg font-bold">
                  ₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
                </p>
              </div>
              <button
                onClick={handleViewCart}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                View Cart & Proceed
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
