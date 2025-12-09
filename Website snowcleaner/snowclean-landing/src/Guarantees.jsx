const GUARANTEES = [
  { icon: "📋", title: "12 месяцев гарантии", text: "Официальная гарантия производителя на все модели снегоуборщиков" },
  { icon: "✅", title: "Сертифицированные поставщики", text: "Работаем только с проверенными производителями с сертификатами качества" },
  { icon: "📞", title: "Поддержка 24/7", text: "Круглосуточная техническая поддержка и консультации" },
];

export default function Guarantees() {
  return (
    <section id="guarantees" className="guarantees p-6">
      <h2 className="section-title">Наши гарантии</h2>
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {GUARANTEES.map((g, i) => (
          <div key={i} className="p-4 bg-white rounded shadow text-center">
            <div className="text-3xl">{g.icon}</div>
            <h3 className="font-semibold">{g.title}</h3>
            <p>{g.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
