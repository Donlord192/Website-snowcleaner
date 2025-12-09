export default function Header() {
  return (
    <header className="header p-4">
      <div className="container flex justify-between items-center">
        <a href="#" className="logo text-xl font-bold">MOTOR OFF</a>
        <nav className="space-x-4">
          <a href="#catalog">Каталог</a>
          <a href="#quiz">Подобрать снегоуборщик</a>
          <a href="#guarantees">Гарантии</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a href="tel:+78001234567">8-800-123-45-67</a>
      </div>
    </header>
  );
}
