import { useState } from "react";

export default function Modal({ onClose, title, children, productName }) {
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isForm = !!productName;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Modal order:", { productName, city, phone });
    setSubmitted(true);

    // TODO: отправка данных на Telegram бота
    // fetch('https://api.telegram.org/bot<token>/sendMessage', {...})
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
        <div className="bg-white rounded-lg p-6 max-w-lg w-11/12 text-center shadow-lg animate-slideIn">
          <div className="text-4xl text-green-500">✓</div>
          <h3 className="text-xl font-bold mt-2">Спасибо за заявку!</h3>
          <p>Мы свяжемся с вами в ближайшее время.</p>
          <button
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={onClose}
          >
            Закрыть
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 max-w-3xl w-11/12 max-h-[80vh] overflow-y-auto relative shadow-lg animate-slideIn">
        <button
          className="absolute top-4 right-4 text-2xl font-bold text-gray-600 hover:text-gray-900"
          onClick={onClose}
        >
          ×
        </button>

        {isForm ? (
          <>
            <h2 className="text-2xl font-bold mb-2">Быстрый заказ</h2>
            <p>Выбранная модель: {productName}</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-2">
              <input
                type="text"
                placeholder="Город"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="tel"
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="btn btn-primary mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Отправить заявку
              </button>
            </form>
          </>
        ) : (
          <>
            {title && <h2 className="text-2xl font-bold mb-4">{title}</h2>}
            <div className="text-gray-700 dark:text-gray-200">{children}</div>
          </>
        )}
      </div>
    </div>
  );
}
