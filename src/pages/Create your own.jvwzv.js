// Create your own (/create-your-own): custom element #lhBuilder (<lh-ui>) renders the bouquet builder
// for the real "Create Your Own Chocolate Bouquet" product.
import { initBuilder } from 'public/lh-builder-page';

$w.onReady(function () {
  let builder;
  try { builder = $w('#lhBuilder'); } catch (e) { return; }
  initBuilder(builder);
});
