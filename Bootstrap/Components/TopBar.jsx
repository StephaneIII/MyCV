function TopBar({ darkMode, onToggleTheme }) {
  return (
    <header className="topbar">
      <button className={`theme-toggle btn ${darkMode ? 'btn-light' : 'btn-outline-light'}`} type="button" aria-pressed={darkMode} onClick={onToggleTheme}>
        Mørk tilstand
      </button>
      <div className="topbar__circuit topbar__circuit--left" aria-hidden="true" />
      <div className="topbar__content container">
        <p className="topbar__name">STÉPHANE <span>KARLSEN</span></p>
        <p className="topbar__line">Webudvikler <b>|</b> <strong>Datamatiker</strong> <b>|</b></p>
        <p className="topbar__line">Professionsbachelorstuderende i <span>Webudvikling</span></p>
      </div>
      <div className="topbar__circuit topbar__circuit--right" aria-hidden="true" />
    </header>
  );
}

export default TopBar;
