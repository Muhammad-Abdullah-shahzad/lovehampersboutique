// Shop all Gifts (/shop-1): custom element #lhShop (<lh-ui>) with tabs (?c=bouquets|candles|hampers) and sort.
import wixLocationFrontend from 'wix-location-frontend';
import { ROUTES, wire, loadCatalog, setData } from 'public/lh-store';

$w.onReady(async function () {
  let shop;
  try { shop = $w('#lhShop'); } catch (e) { return; }
  if (!shop || typeof shop.setAttribute !== 'function') return;

  const c = wixLocationFrontend.query.c || 'all';
  shop.setAttribute('view', 'shop');
  wire(shop);
  setData(shop, { routes: ROUTES, c, products: [] });
  try {
    setData(shop, { routes: ROUTES, c, products: await loadCatalog() });
  } catch (e) {
    console.error('[lh] could not load the catalogue', e);
  }
});
