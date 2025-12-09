import React, { useState } from "react";

export default function Quiz() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ budget: "", purpose: "", city: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const TELEGRAM_TOKEN = "8503136906:AAFXhMU2baaMb4_tNGF7k6WCmRoXqkKMScQ";
  const CHAT_ID = "-5068262360";

  const handleNext = () => setStep(prev => prev + 1);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = `Новая заявка!\nБюджет: ${form.budget}\nЦель: ${form.purpose}\nГород: ${form.city}\nТелефон: ${form.phone}`;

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
        setSubmitted(true);
      } else {
        console.error("Ошибка Telegram API:", data);
        alert("Не удалось отправить заявку.");
      }
    } catch (err) {
      console.error("Ошибка отправки:", err);
      alert("Ошибка при отправке заявки.");
    }
  };

  if (submitted) {
    return (
      <div className="quiz-container-result animate-fadeIn">
        <div className="quiz-result-icon">✓</div>
        <h3 className="quiz-result-title">Спасибо!</h3>
        <p className="quiz-result-text">Мы свяжемся с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <section id="quiz" className="quiz-container animate-fadeIn">
      <h2 className="quiz-section-title">Подберите идеальный снегоуборщик</h2>

      {step === 1 && (
        <div className="quiz-step-container animate-fadeInUp">
          <h3 className="quiz-step-title">Ваш бюджет?</h3>
          <div className="quiz-step-buttons">
            {["до 20k", "20–40k", "40k+"].map(b => (
              <button key={b} className="quiz-btn" onClick={() => { setForm({ ...form, budget: b }); handleNext(); }}>
                {b}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="quiz-step-container animate-fadeInUp">
          <h3 className="quiz-step-title">Для каких целей нужен?</h3>
          <div className="quiz-step-buttons">
            {["дом", "бизнес", "большая территория"].map(p => (
              <button key={p} className="quiz-btn" onClick={() => { setForm({ ...form, purpose: p }); handleNext(); }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="quiz-step-container animate-fadeInUp">
          <h3 className="quiz-step-title">Ваш город</h3>
          <input
            name="city"
            className="quiz-input-field"
            value={form.city}
            onChange={handleChange}
            placeholder="Введите город"
          />
          <button className="quiz-btn quiz-btn-next" onClick={handleNext}>Далее</button>
        </div>
      )}

      {step === 4 && (
        <div className="quiz-step-container animate-fadeInUp">
          <h3 className="quiz-step-title">Телефон</h3>
          <input
            name="phone"
            className="quiz-input-field"
            value={form.phone}
            onChange={handleChange}
            placeholder="+7 (___) ___-__-__"
          />
          <button className="quiz-btn quiz-btn-next" onClick={handleSubmit}>Отправить заявку</button>
        </div>
      )}
    </section>
  );
}