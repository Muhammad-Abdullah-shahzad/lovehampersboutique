// Page code for the "Create your own" page. Once that page exists, its page file only needs:
//   import { initBuilder } from 'public/lh-builder-page';
//   $w.onReady(() => initBuilder($w('#lhBuilder')));
import wixLocationFrontend from 'wix-location-frontend';
import { ROUTES, wire, setData, loadCatalog, getProductForCart, getProductForPage, getCyoProductId } from 'public/lh-store';

export async function initBuilder(builder) {
  if (!builder || typeof builder.setAttribute !== 'function') return;
  builder.setAttribute('view', 'builder');
  wire(builder);
  setData(builder, { routes: ROUTES });
  try {
    const id = await getCyoProductId();
    setData(builder, { routes: ROUTES, product: await getProductForCart(id) });
  } catch (e) {
    console.error('[lh] could not load the Create Your Own product', e);
  }
}

// Product page (/product-page/<slug>): the same builder layout, for any product.
export async function initProduct(el) {
  if (!el || typeof el.setAttribute !== 'function') return;
  el.setAttribute('view', 'product');
  wire(el);
  const slug = (wixLocationFrontend.path || []).filter(Boolean).pop();
  try {
    const [product, catalog] = await Promise.all([getProductForPage(slug), loadCatalog().catch(() => [])]);
    if (!product) return;
    const related = catalog.filter((p) => p.group === product.group && p.id !== product.id).slice(0, 5);
    setData(el, { routes: ROUTES, product, related });
  } catch (e) {
    console.error('[lh] could not load the product', e);
  }
}
