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
    if (open) wixEcomFrontend.openSideCart();
    return 'added';
  } catch (err) {
    console.warn('[lh] add to basket failed, opening product page instead', err);
    if (path) wixLocationFrontend.to(path);
    return 'details';
  }
}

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
    if (d.type === 'cart') return wixEcomFrontend.openSideCart();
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
