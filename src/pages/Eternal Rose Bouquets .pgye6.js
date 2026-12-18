// Old page: the shop now lives on /shop-1 (new design), so send visitors there.
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {
  wixLocationFrontend.to('/shop-1?c=bouquets');
});
