// The dark / system / light switch in the menu bar. Loaded in <head>, before the page is drawn,
// so a saved theme doesn't flash. With nothing saved, the page follows the system.
{
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  } catch {}

  document.addEventListener('DOMContentLoaded', () => {
    const themeSwitch = document.querySelector('.theme-switch');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    // The browser's own bar takes the menu bar's color.
    const matchBar = () => { themeColor.content = getComputedStyle(document.querySelector('.menubar')).backgroundColor; };

    themeSwitch.querySelector(`[value="${root.dataset.theme ?? 'system'}"]`).checked = true;
    themeSwitch.hidden = false;
    addEventListener('load', matchBar);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', matchBar);

    themeSwitch.addEventListener('change', ({ target }) => {
      const theme = target.value;
      if (theme === 'system') delete root.dataset.theme;
      else root.dataset.theme = theme;
      matchBar();
      try {
        if (theme === 'system') localStorage.removeItem('theme');
        else localStorage.setItem('theme', theme);
      } catch {}
    });
  });
}
