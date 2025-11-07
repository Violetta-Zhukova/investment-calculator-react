import logo from "../assets/investment-calculator-logo.png";

export default function Header() {
  return (
    <header id="header">
      <img src={logo} alt="Картинка мешок с деньгами" />
      <h1>Инвестиционный калькулятор</h1>
    </header>
  );
}
