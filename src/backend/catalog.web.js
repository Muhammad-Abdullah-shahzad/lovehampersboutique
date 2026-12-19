// Live catalogue for the custom design (Wix Stores, Catalog V3).
// Read-only: these methods never create, change or delete products.
import { Permissions, webMethod } from 'wix-web-module';
// Wix JavaScript SDK package (installed with `wix install @wix/stores`); the built-in
// 'wix-stores.v3' Velo module on this site lacks queryProducts/searchProducts.
import { productsV3 } from '@wix/stores';

export const CYO_SLUG = 'create-your-own-chocolate-bouquet-just-the-way-you-want-it';

// "wix:image://v1/<id>/<name>#..." | "https://..." | { id, url } -> media id or full url
// A media item's picture: the image itself, or a video's poster frame.
function itemPic(m) {
  if (!m) return '';
  if (m.image) return mediaRef(m.image);
  const v = m.video;
  if (!v) return '';
  // SDK form: "wix:video://v1/<id>/<file>#posterUri=<poster id>&posterWidth=..."
  if (typeof v === 'string') {
    const pm = /posterUri=([^&]+)/.exec(v);
    return pm ? decodeURIComponent(pm[1]) : '';
  }
  const poster = (v.posters && v.posters[0]) || v.poster || v.thumbnail;
  if (poster) return typeof poster === 'string' ? mediaRef(poster) : mediaRef(poster.id || poster.url);
  return '';
}
function mediaRef(img) {
  if (!img) return '';
  if (typeof img === 'object') return img.id || img._id || img.url || '';
  const m = /^wix:image:\/\/v1\/([^/]+)\//.exec(img);
  return m ? m[1] : img;
}

// Shop tabs. Wix categories need a beta API, so products are grouped by name.
function group(name) {
  const n = (name || '').toLowerCase();
  if (/hamper|gift set|advent|easter/.test(n)) return 'hampers';
  if (/candle|wax|pumpkin/.test(n) && !/bouquet/.test(n)) return 'candles';
  return 'bouquets';
}

const amount = (range) => Number(range && range.minValue && range.minValue.amount) || 0;

function slim(p) {
  const price = amount(p.actualPriceRange);
  const was = amount(p.compareAtPriceRange);
  return {
    id: p._id,
    name: (p.name || '').replace(/&amp;/g, '&').trim(),
    slug: p.slug,
    path: (p.url && (p.url.relativePath || p.url.url)) || `/product-page/${p.slug}`,
    price,
    was: was > price ? was : 0,
    image: itemPic(p.media && p.media.main) || (((p.media && p.media.itemsInfo && p.media.itemsInfo.items) || []).map(itemPic).find(Boolean) || ''),
    group: group(p.name),
    simple: !(p.options && p.options.length) && !(p.modifiers && p.modifiers.length),
    inStock: !(p.inventory && p.inventory.availabilityStatus === 'OUT_OF_STOCK'),
    created: p._createdDate ? new Date(p._createdDate).getTime() : 0,
  };
}

async function allProducts() {
  if (typeof productsV3.queryProducts !== 'function' && typeof productsV3.searchProducts === 'function') {
    const items = [];
    let cursor;
    for (let i = 0; i < 20; i++) {
      const res = await productsV3.searchProducts({
        search: { cursorPaging: cursor ? { limit: 100, cursor } : { limit: 100 } },
        fields: ['URL'],
      });
      items.push(...(res.products || []));
      cursor = res.pagingMetadata && res.pagingMetadata.cursors && res.pagingMetadata.cursors.next;
      if (!cursor) break;
    }
    return items;
  }
  const items = [];
  let res = await productsV3.queryProducts({ fields: ['URL'] }).limit(100).find();
  for (;;) {
    items.push(...res.items);
    if (!res.hasNext()) break;
    res = await res.next();
  }
  return items;
}

export const getCatalog = webMethod(Permissions.Anyone, async () => {
  const items = await allProducts();
  return items.filter((p) => p.visible !== false).map(slim);
});

// Lists what this site's Velo stores module actually offers (for debugging in the console).
export const catalogApiInfo = webMethod(Permissions.Anyone, async () => Object.keys(productsV3 || {}));

// Everything the basket and the builder need for one product.
async function productDetails(productId) {
  const p = await productsV3.getProduct(productId, { fields: ['URL', 'MEDIA_ITEMS_INFO', 'VARIANT_OPTION_CHOICE_NAMES', 'PLAIN_DESCRIPTION'] });
  const variants = ((p.variantsInfo && p.variantsInfo.variants) || []).map((v) => ({
    id: v._id,
    price: Number(v.price && v.price.actualPrice && v.price.actualPrice.amount) || 0,
    inStock: !(v.inventoryStatus && v.inventoryStatus.inStock === false),
    choices: (v.choices || []).map((c) => ({
      optionId: c.optionChoiceIds && c.optionChoiceIds.optionId,
      choiceId: c.optionChoiceIds && c.optionChoiceIds.choiceId,
    })),
  }));
  return {
    ...slim(p),
    description: (p.plainDescription || '').replace(/\s+/g, ' ').trim(),
    images: ((p.media && p.media.itemsInfo && p.media.itemsInfo.items) || [])
      .map(itemPic).filter(Boolean),
    options: (p.options || []).map((o) => ({
      id: o._id,
      name: (o.name || '').trim(),
      swatch: o.optionRenderType === 'SWATCH_CHOICES',
      choices: ((o.choicesSettings && o.choicesSettings.choices) || [])
        .filter((c) => c.visible !== false)
        .map((c) => ({ id: c.choiceId, name: c.name, color: c.colorCode || '', inStock: c.inStock !== false })),
    })),
    modifiers: (p.modifiers || [])
      .filter((m) => m.modifierRenderType === 'FREE_TEXT')
      .map((m) => ({
        id: m._id,
        key: (m.freeTextSettings && (m.freeTextSettings.key || m.freeTextSettings.title)) || m.key || m.name,
        title: (m.freeTextSettings && m.freeTextSettings.title) || m.name,
        max: (m.freeTextSettings && m.freeTextSettings.maxCharCount) || 500,
        required: !!m.mandatory,
      })),
    variants,
  };
}

export const getProductForCart = webMethod(Permissions.Anyone, (productId) => productDetails(productId));

export const getProductForPage = webMethod(Permissions.Anyone, async (slug) => {
  const r = await productsV3.getProductBySlug(slug, { fields: [] });
  const id = r && (r.product ? r.product._id : r._id);
  return id ? productDetails(id) : null;
});

export const getCyoProductId = webMethod(Permissions.Anyone, async () => {
  const r = await productsV3.getProductBySlug(CYO_SLUG, { fields: [] });
  return r && r.product && r.product._id;
});
