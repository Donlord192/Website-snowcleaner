export default function Advantages() {
  const items = [
    {
      icon: "🚚",
      title: "Прямая поставка",
      text: "Работаем напрямую с производителями без посредников",
    },
    {
      icon: "💰",
      title: "Экономия 30%",
      text: "Цены ниже рыночных благодаря прямым поставкам",
    },
    {
      icon: "🛡️",
      title: "Гарантия 12 месяцев",
      text: "Официальная гарантия на все модели снегоуборщиков",
    },
    {
      icon: "⚡",
      title: "Быстрая доставка",
      text: "Доставка по всей России в кратчайшие сроки",
    },
  ];

  return (
    <section id="advantages" className="advantages-section fade-in">
      <h2 className="section-title">Почему выбирают нас</h2>

      <div className="advantages-grid">
        {items.map((item, index) => (
          <div key={index} className="adv-card">
            <div className="adv-icon">{item.icon}</div>
            <h3 className="adv-title">{item.title}</h3>
            <p className="adv-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
