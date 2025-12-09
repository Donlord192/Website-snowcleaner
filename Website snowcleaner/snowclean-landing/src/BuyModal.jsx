import React, { useState } from "react";

export default function BuyModal({ product, onClose }) {
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  const TELEGRAM_TOKEN = "8503136906:AAFXhMU2baaMb4_tNGF7k6WCmRoXqkKMScQ";
  const CHAT_ID = "-5068262360";

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = `Новая заявка!\nПродукт: ${product.name}\nГород: ${city}\nТелефон: ${phone}`;

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message
        })
      });

      const data = await res.json();

      if (data.ok) {
        alert("Заказ отправлен!");
      } else {
        console.error("Ошибка Telegram API:", data);
        alert("Не удалось отправить заказ.");
      }
    } catch (err) {
      console.error("Ошибка отправки:", err);
      alert("Ошибка при отправке заявки.");
    }

    onClose();
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-inner">
          <div className="modal-image-block">
            <img src={product.img} alt={product.name} />
            <p className="modal-description">{product.description || "Описание скоро будет."}</p>
          </div>
          <div className="modal-info">
            <h2 className="modal-title">{product.name}</h2>
            <p className="modal-price">
              <span style={{ textDecoration: "line-through", color: "#999", marginRight: "0.5rem" }}>
                {product.priceOld} ₽
              </span>
              <span style={{ color: "#fd0d0dff", fontWeight: "700" }}>
                {product.priceNew} ₽
              </span>
            </p>
            <form className="modal-form" onSubmit={handleSubmit}>
              <input
                className="form-input"
                type="text"
                placeholder="Город"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
              <input
                className="form-input"
                type="tel"
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <button type="submit" className="btn-modal">Отправить заказ</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
