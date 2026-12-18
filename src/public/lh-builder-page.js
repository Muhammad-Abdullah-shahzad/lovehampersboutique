// Page code for the "Create your own" page. Once that page exists, its page file only needs:
//   import { initBuilder } from 'public/lh-builder-page';
//   $w.onReady(() => initBuilder($w('#lhBuilder')));
import { ROUTES, wire, setData, getProductForCart, getCyoProductId } from 'public/lh-store';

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
