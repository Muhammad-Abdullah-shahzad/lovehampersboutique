// Shared page-code helpers for the custom design.
// Custom elements fire one 'lh' event with { type, ... }; page code answers here.
import wixLocationFrontend from 'wix-location-frontend';
import wixEcomFrontend from 'wix-ecom-frontend';
import { currentCart } from 'wix-ecom-backend';
import { getCatalog, getProductForCart, getProductForPage, getCyoProductId } from 'backend/catalog.web';

export const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';

// Where the custom navigation goes. Shop tabs use ?c=bouquets|candles|hampers.
export const ROUTES = {
  home: '/',
  shop: '/shop-1',
  create: '/create-your-own',
};

let catalogPromise;
export function loadCatalog() {
  if (!catalogPromise) catalogPromise = getCatalog().catch((e) => { catalogPromise = null; throw e; });
  return catalogPromise;
}

// Finds the variant that matches the chosen { optionId: choiceId } map.
function pickVariant(product, chosen) {
  const vs = product.variants || [];
  if (vs.length <= 1) return vs[0];
  return vs.find((v) => v.choices.every((c) => chosen[c.optionId] === c.choiceId));
}

// Adds one product to the real Wix cart. Returns 'added' or 'details' (sent to the product page).
export async function addToBasket({ productId, path, chosen = {}, text = {}, quantity = 1, open = true }) {
  try {
    const product = await getProductForCart(productId);
    const variant = pickVariant(product, chosen);
    if (!variant || !variant.id) throw new Error('No matching variant');
    const options = { variantId: variant.id };
    const custom = {};
    (product.modifiers || []).forEach((m) => { if (text[m.id]) custom[m.key] = text[m.id]; });
    if (Object.keys(custom).length) options.customTextFields = custom;
    await currentCart.addToCurrentCart({
      lineItems: [{ quantity, catalogReference: { appId: STORES_APP_ID, catalogItemId: productId, options } }],
    });
    await wixEcomFrontend.refreshCart();
    if (open) openBasket();
    return 'added';
  } catch (err) {
    console.warn('[lh] add to basket failed, opening product page instead', err);
    if (path) wixLocationFrontend.to(path);
    return 'details';
  }
}

// Basket contents for the header drawer: { count, lines, subtotal }.
const imgId = (v) => {
  const s = typeof v === 'string' ? v : (v && (v.url || v.id)) || '';
  const m = /wix:image:\/\/v1\/([^/#]+)/.exec(s);
  return m ? m[1] : s;
};
const txt = (v) => (v && (v.translated || v.original)) || (typeof v === 'string' ? v : '');
export async function cartState() {
  try {
    const cart = await currentCart.getCurrentCart();
    const lines = (cart.lineItems || []).map((li) => ({
      id: li._id,
      name: txt(li.productName),
      qty: li.quantity || 1,
      price: (li.price && li.price.formattedAmount) || '',
      img: imgId(li.image),
      opts: (li.descriptionLines || []).map((d) => `${txt(d.name)}: ${txt(d.plainText) || txt(d.colorInfo)}`).filter((x) => !/^: $/.test(x)).join(' · '),
    }));
    return { count: lines.reduce((n, l) => n + l.qty, 0), lines, subtotal: (cart.subtotal && cart.subtotal.formattedAmount) || '' };
  } catch (e) {
    return { count: 0, lines: [], subtotal: '' }; // no cart yet
  }
}

function headerEl() {
  try { const h = $w('#lhHeader'); return h && typeof h.setAttribute === 'function' ? h : null; } catch (e) { return null; }
}
export async function paintHeader(header = headerEl()) {
  if (!header) return;
  const isHome = (wixLocationFrontend.path || []).filter(Boolean).length === 0;
  const cart = await cartState();
  setData(header, { routes: ROUTES, overlay: isHome, count: cart.count, cart });
}
export async function openBasket() {
  const h = headerEl();
  if (!h) return wixEcomFrontend.openSideCart();
  await paintHeader(h);
  h.setAttribute('result', JSON.stringify({ type: 'opencart', t: Date.now() }));
}

// Drawer actions sent by the header.
export const basketActions = {
  qty: async ({ id, qty }, el) => {
    try {
      if (qty <= 0) await currentCart.removeLineItemsFromCurrentCart([id]);
      else await currentCart.updateCurrentCartLineItemQuantity([{ _id: id, quantity: qty }]);
      await wixEcomFrontend.refreshCart();
    } catch (e) { console.warn('[lh] basket update failed', e); }
    await paintHeader(el);
  },
  viewcart: () => wixEcomFrontend.navigateToCartPage(),
  checkout: async (d, el) => {
    try {
      const { checkoutId } = await currentCart.createCheckoutFromCurrentCart({ channelType: 'WEB' });
      await wixEcomFrontend.navigateToCheckoutPage(checkoutId);
    } catch (e) {
      console.warn('[lh] checkout failed, going to cart page', e);
      el.setAttribute('result', JSON.stringify({ type: 'checkoutfail', t: Date.now() }));
      wixEcomFrontend.navigateToCartPage();
    }
  },
};

export async function cartCount() {
  try {
    const cart = await currentCart.getCurrentCart();
    return (cart.lineItems || []).reduce((n, li) => n + (li.quantity || 0), 0);
  } catch (e) {
    return 0; // no cart yet
  }
}

// Wires the standard events every custom element can send.
export function wire(el, extra = {}) {
  el.on('lh', async (e) => {
    const d = e.detail || {};
    if (extra[d.type]) return extra[d.type](d, el);
    if (d.type === 'nav' && d.path) return wixLocationFrontend.to(d.path);
    if (d.type === 'cart') return null; // the drawer opens itself instantly
    if (d.type === 'opts' && d.productId) { // size picker on product cards
      let product = null;
      try { product = await getProductForCart(d.productId); } catch (err) { console.warn('[lh] options failed', err); }
      return el.setAttribute('result', JSON.stringify({ type: 'opts', token: d.token, product }));
    }
    if (d.type === 'add') {
      const result = await addToBasket(d);
      el.setAttribute('result', JSON.stringify({ token: d.token, result }));
    }
  });
}

export function setData(el, data) {
  el.setAttribute('data', JSON.stringify(data));
}

export { getProductForCart, getProductForPage, getCyoProductId };
