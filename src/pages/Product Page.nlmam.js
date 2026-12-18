// Product page: custom element #lhProduct (<lh-ui>) shows the product in the new design
// (gallery, options, gift message, add to bag, related gifts).
import { initProduct } from 'public/lh-builder-page';

$w.onReady(function () {
  let el;
  try { el = $w('#lhProduct'); } catch (e) { return; }
  initProduct(el);
});
