import FadeInSection from "./FadeInSection";

export default function Hero() {
  return (
    <FadeInSection>
      <section className="hero">
        
        {/* ЛЕВАЯ ЧАСТЬ */}
        <div className="hero-left">
          <div className="hero-content">
            <h1 className="hero-title">
              Мощные снегоуборщики MOTOR OFF для русских зим от производителя с гарантией 12 месяцев
            </h1>

            <p className="hero-brand">
              Наш бренд насчитывает более 35 000 произведенных снегоуборщиков. Продаем наше оборудование более чем в 38 стран по всему миру.
            </p>

            <button
              onClick={() =>
                document.getElementById("quiz").scrollIntoView({ behavior: "smooth" })
              }
              className="btn-primary"
            >
              Подобрать подходящую снегоуборочную технику
            </button>

            <p className="hero-cta-text">
              Узнайте за 1 минуту стоимость вашей снегоуборочной машины
            </p>
          </div>
        </div>
          {/* КАРТИНКА */}
          <div className="hero-image">
            <img
              src="/src/assets/snowmachine.png"
              alt="Снегоуборщик"
            />
          </div>
        {/* ПРАВАЯ ЧАСТЬ */}
        <div className="hero-right">

          <div className="price-box">
            <div className="price-amount">От 29 400 руб</div>
            <div className="price-text">
              Оборудование продается напрямую с завода без посредников и дилеров
            </div>
          </div>

          <div className="manufacturer-box">
            <h3>Напрямую от производителя</h3>
            <p>за счет чего уменьшаем стоимость не ухудшая качества</p>
          </div>

        </div>
      </section>
    </FadeInSection>
  );
}