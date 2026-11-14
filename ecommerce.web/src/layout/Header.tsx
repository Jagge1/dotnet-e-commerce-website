import logo from '../assets/Möbelo-logo.png'



function Header() {
  return (
        <header className="store-header">
          <div className="store-header-inner">
            <a className="store-brand" href="/">
            
                <img src={logo} alt = "Möbelo" width={120}/>
            
            </a>
          </div>
        </header>        
  );
}

export default Header;