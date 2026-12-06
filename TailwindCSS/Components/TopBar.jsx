function TopBar({ darkMode, onToggleTheme }) {
  return (
    <header className="topbar">
      <button
        className={`absolute top-4 right-5 z-2 cursor-pointer rounded border border-white px-3 py-1.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${darkMode ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-transparent text-white hover:bg-white hover:text-slate-900'}`}
        type="button"
        aria-pressed={darkMode}
        onClick={onToggleTheme}
      >
        Mørk tilstand
      </button>
      <div className="topbar__circuit topbar__circuit--left" aria-hidden="true" />
      <div className="topbar__content mx-auto w-full max-w-7xl">
        <p className="topbar__name">STÉPHANE <span>KARLSEN</span></p>
        <p className="topbar__line">Webudvikler <b>|</b> <strong>Datamatiker</strong> <b>|</b></p>
        <p className="topbar__line">Professionsbachelorstuderende i <span>Webudvikling</span></p>
      </div>
      <div className="topbar__circuit topbar__circuit--right" aria-hidden="true" />
    </header>
  );
}

export default TopBar;
