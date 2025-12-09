const REVIEWS = [
  {id: 1, name: 'Иван', text: 'Отличный снегоуборщик! Очень доволен покупкой.'},
  {id: 2, name: 'Мария', text: 'Быстрая доставка и качественный товар.'},
  {id: 3, name: 'Алексей', text: 'Рекомендую всем друзьям!'},
  {id: 4, name: 'Екатерина', text: 'Цена соответствует качеству.'},
  {id: 5, name: 'Дмитрий', text: 'Сервис на высоте, спасибо!'},
  {id: 6, name: 'Ольга', text: 'Очень удобный и мощный снегоуборщик.'}
];

export default function Reviews() {
  return (
    <section className="reviews container">
      <h2>Отзывы наших клиентов</h2>
      <div className="reviews-grid">
        {REVIEWS.map(review => (
          <div key={review.id} className="review-card">
            <p>"{review.text}"</p>
            <span>- {review.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
