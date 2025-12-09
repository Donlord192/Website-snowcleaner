import React, { useState } from "react";

const PRODUCTS = [
  { id: 1, name: 'DAST 3221Li SET', power: '5.5', width: '56', priceOld: 42000, priceNew: 29400, img: './src/assets/snowblower1.jpg', description: `
Мощность двигателя: 2600 Вт
Тип двигателя: щеточный
Ширина уборки: 460 мм
Высота уборки: 270 мм
Дальность выброса снега: до 10 м
Поворот трубы выброса: 190°
Наличие фары: есть
Система привода: Grab'n Go
Материал шнека: металл/резина
Габариты упаковки (Д*Ш*В): 575x490x435 мм
Вес: 15,75 кг
Вес брутто: 18,1 кг
` },
  { id: 2, name: 'Снегоуборщик Huter SGC 4100', power: '5.5', width: '56', priceOld: 45000, priceNew: 31500, img: './src/assets/snowblower2.jpg', description: `
Мощность двигателя: 3000 Вт
Тип двигателя: щеточный
Ширина уборки: 500 мм
Высота уборки: 280 мм
Дальность выброса снега: до 9 м
Поворот трубы выброса: 180°
Наличие фары: есть
Система привода: Grab'n Go
Материал шнека: металл/резина
Габариты упаковки (Д*Ш*В): 580x500x440 мм
Вес: 17 кг
Вес брутто: 19 кг
` },
  { id: 3, name: 'Снегоуборщик Champion ST861', power: '5.5', width: '56', priceOld: 47000, priceNew: 32900, img: './src/assets/snowblower3.jpg', description:'' },
  { id: 4, name: 'Снегоуборщик Daewoo DAST 3000E', power: '5.5', width: '56', priceOld: 38000, priceNew: 26600, img: './src/assets/snowblower4.jpg', description:'' },
  { id: 5, name: 'Снегоуборщик PATRIOT PS 911', power: '5.5', width: '56', priceOld: 52000, priceNew: 36400, img: './src/assets/snowblower5.jpg', description:'' },
  { id: 6, name: 'Снегоуборщик CHAMPION ST656', power: '5.5', width: '56', priceOld: 48000, priceNew: 33600, img: './src/assets/snowblower6.jpg', description:'' },
  { id: 7, name: 'Снегоуборщик бензиновый DAEWOO S 6560', power: '5.5', width: '56', priceOld: 51000, priceNew: 35700, img: './src/assets/snowblower7.jpg', description:'' },
  { id: 8, name: 'Бензиновый снегоуборщик BOXBOT GS 700', power: '5.5', width: '56', priceOld: 53000, priceNew: 37100, img: './src/assets/snowblower8.jpg', description:'' },
  { id: 9, name: 'Бензиновый снегоуборщик BOXBOT GS 770X', power: '5.5', width: '56', priceOld: 56000, priceNew: 39200, img: './src/assets/snowblower9.jpg', description:'' },
  { id: 10, name: 'Снегоуборщик бензиновый DAEWOO DAST 1590', power: '5.5', width: '56', priceOld: 62000, priceNew: 43400, img: './src/assets/snowblower10.jpg', description:'' },
  { id: 11, name: 'Снегоуборщик Huter SGC 8100C', power: '5.5', width: '56', priceOld: 65000, priceNew: 45500, img: './src/assets/snowblower10.jpg', description:'' },
  { id: 12, name: 'Снегоуборщик CHAMPION ST1170BS', power: '5.5', width: '56', priceOld: 69000, priceNew: 48300, img: './src/assets/snowblower11.jpg', description:'' },
  { id: 13, name: 'Снегоуборщик бензиновый Patriot PS 601', power: '5.5', width: '56', priceOld: 43000, priceNew: 30100, img: './src/assets/snowblower12.jpg', description:'' },
  { id: 14, name: 'Бензиновый снегоуборщик BOXBOT GS 755X', power: '5.5', width: '56', priceOld: 55000, priceNew: 38500, img: './src/assets/snowblower13.jpg', description:'' },
  { id: 15, name: 'Снегоуборщик PATRIOT PS 603 Led', power: '5.5', width: '56', priceOld: 48000, priceNew: 33600, img: './src/assets/snowblower14.jpg', description:'' },
  { id: 16, name: 'Снегоуборочная машина гусеничная PATRIOT PS 707 T', power: '5.5', width: '56', priceOld: 76000, priceNew: 53200, img: './src/assets/snowblower15.jpg', description:'' },
  { id: 17, name: 'Снегоуборщик Patriot СИБИРЬ 57', power: '5.5', width: '56', priceOld: 49000, priceNew: 34300, img: './src/assets/snowblower16.jpg', description:'' },
  { id: 18, name: 'Бензиновый снегоуборщик PATRIOT PS 603', power: '5.5', width: '56', priceOld: 47000, priceNew: 32900, img: './src/assets/snowblower17.jpg', description:'' },
  { id: 19, name: 'Снегоуборщик Champion ST553', power: '5.5', width: '56', priceOld: 42000, priceNew: 29400, img: './src/assets/snowblower18.jpg', description:'' },
  { id: 20, name: 'Снегоуборщик Huter SGC 4000', power: '5.5', width: '56', priceOld: 39000, priceNew: 27300, img: './src/assets/snowblower19.jpg', description:'' },
  { id: 21, name: 'Снегоуборщик электрический DAEWOO DAST 2600E', power: '5.5', width: '56', priceOld: 31000, priceNew: 21700, img: './src/assets/snowblower20.jpg', description:'' },
  { id: 22, name: 'Снегоуборщик бензиновый Champion ST556', power: '5.5', width: '56', priceOld: 45000, priceNew: 31500, img: './src/assets/snowblower21.jpg', description:'' }
];

export default function Catalog({ onSelect }) {
  const [visibleCount, setVisibleCount] = useState(6);

  const showMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, PRODUCTS.length));
  };

  return (
    <section className="catalog container">
      <h2 className="section-title">Каталог товаров</h2>
      <div className="products-grid">
        {PRODUCTS.slice(0, visibleCount).map(product => (
          <div key={product.id} className="product-card animate-fadeInUp">
            <img src={product.img} alt={product.name} className="product-image"/>
            <h3>{product.name}</h3>
            <p>Мощность: {product.power} кВт</p>
            <p>Ширина: {product.width} см</p>
            <div className="prices">
              <span className="old-price">{product.priceOld.toLocaleString()} ₽</span>
              <span className="new-price">{product.priceNew.toLocaleString()} ₽</span>
            </div>
            <button className="btn btn-primary" onClick={() => onSelect(product)}>
            Выбрать
          </button>
          </div>
        ))}
      </div>
      {visibleCount < PRODUCTS.length && (
        <div className="show-more-container">
          <button className="btn btn-secondary show-more" onClick={showMore}>Показать ещё</button>
        </div>
      )}
    </section>
  );
}
