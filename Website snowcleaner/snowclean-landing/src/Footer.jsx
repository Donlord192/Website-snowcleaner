import React, { useState } from "react";
import Modal from "./Modal";
import Privacy from "./pages/Privacy";
import Refund from "./pages/Refund";
import Processing from "./pages/Processing";

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", component: null });

  const openModal = (title, Component) => {
    setModalContent({ title, component: Component });
    setModalOpen(true);
  };

  return (
    <footer id="contacts" className="footer p-6 bg-gray-900 text-white">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h4 className="font-semibold mb-2">Контакты</h4>
            <p>Телефон: <a href="tel:+78001234567" className="underline hover:text-blue-400">+7 (800) 123-45-67</a></p>
            <p>Email: <a href="mailto:info@motoroff.ru" className="underline hover:text-blue-400">info@motoroff.ru</a></p>
            <p>Режим работы: Пн-Вс, 9:00 - 21:00</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Политики</h4>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => openModal("Политика конфиденциальности", <Privacy />)}
                  className="footer-btn"
                >
                  Политика конфиденциальности
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal("Политика возврата", <Refund />)}
                  className="footer-btn"
                >
                  Политика возврата
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal("Политика обработки данных", <Processing />)}
                  className="footer-btn"
                >
                  Политика обработки данных
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-6 text-gray-400">
          &copy; {new Date().getFullYear()} MOTOR OFF. Все права защищены.
        </div>


        {modalOpen && (
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title={modalContent.title}
          >
            {modalContent.component}
          </Modal>
        )}
      </div>
    </footer>
  );
}
