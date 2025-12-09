import { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Advantages from "./Advantages";
import Catalog from "./Catalog";
import Quiz from "./Quiz";
import Guarantees from "./Guarantees";
import Reviews from "./Reviews";
import Footer from "./Footer";
import Modal from "./Modal";
import FadeInSection from "./FadeInSection";
import BuyModal from "./BuyModal";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showOtherModal, setShowOtherModal] = useState(false); // для другой модалки

  return (
    <div>
      <FadeInSection>
        <Header />
      </FadeInSection>
      <FadeInSection>
        <Hero />
      </FadeInSection>
      <FadeInSection>
        <Advantages />
      </FadeInSection>
      <FadeInSection>
        <Catalog onSelect={setSelectedProduct} />
      </FadeInSection>
      <FadeInSection>
        <Quiz />
      </FadeInSection>
      <FadeInSection>
        <Guarantees />
      </FadeInSection>
      <FadeInSection>
        <Reviews />
      </FadeInSection>
      <FadeInSection>
        <Footer />
      </FadeInSection>

      {/* Новая модалка покупки товара */}
      {selectedProduct && (
      <BuyModal 
      product={selectedProduct}   // теперь это объект продукта
      onClose={() => setSelectedProduct(null)} 
      />
      )}

      {/* Старая модалка для других целей */}
      {showOtherModal && (
        <Modal onClose={() => setShowOtherModal(false)} />
      )}
    </div>
  );
}