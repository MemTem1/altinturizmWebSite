import './Header.css'
const Header = ()=>{
    return(
        <nav className="menu">
      <div className="menu-logo">
        <span>Altın</span>Turizm
      </div>

      <ul className="menu-links">
        <li><a href="#ekibimiz">Ekibimiz</a></li>
        <li><a href="#projelerimiz">Projelerimiz</a></li>
        <li><a href="#araclarimiz">Araçlarımız</a></li>
        <li><a href="#iletisim">İletişim</a></li>
      </ul>
    </nav>
    )
}
export default Header