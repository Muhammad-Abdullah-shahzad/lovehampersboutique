// Home: custom element #lhHome (<lh-ui>) renders hero, featured blocks and the tabbed collection.
import { ROUTES, wire, loadCatalog, setData } from 'public/lh-store';

$w.onReady(async function () {
  let home;
  try { home = $w('#lhHome'); } catch (e) { return; }
  if (!home || typeof home.setAttribute !== 'function') return;

  home.setAttribute('view', 'home');
  wire(home);
  setData(home, { routes: ROUTES, products: [] });
  try {
    setData(home, { routes: ROUTES, products: await loadCatalog() });
  } catch (e) {
    console.error('[lh] could not load the catalogue', e);
  }
});
