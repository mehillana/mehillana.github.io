// Pestanyes accessibles (WAI-ARIA): clic, fletxes, Inici i Fi. L'enllaç amb #id obre la pestanya corresponent.
document.querySelectorAll('[role=tablist]').forEach((llista) => {
  const tabs = [...llista.querySelectorAll('[role=tab]')];
  const obre = (tab, focus) => {
    tabs.forEach((t) => {
      const sel = t === tab;
      t.setAttribute('aria-selected', sel);
      t.tabIndex = sel ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !sel;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => obre(t));
    t.addEventListener('keydown', (e) => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      obre(tabs[(j + tabs.length) % tabs.length], true);
    });
  });
  const desitjada = tabs.find((t) => location.hash && t.id === location.hash.slice(1));
  obre(desitjada || tabs[0]);
});
