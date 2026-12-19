// Site-wide: custom header (#lhHeader) and footer (#lhFooter), both <lh-ui> custom elements
// set to "Show on all pages" in the Editor.
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import { contacts } from 'wix-crm-frontend';
import { ROUTES, wire, setData, paintHeader, basketActions } from 'public/lh-store';

function el(id) {
  try {
    const e = $w(id);
    return e && typeof e.setAttribute === 'function' ? e : null;
  } catch (err) {
    return null; // element not placed yet
  }
}

$w.onReady(async function () {
  const header = el('#lhHeader');
  const footer = el('#lhFooter');

  if (header) {
    header.setAttribute('view', 'header');
    wire(header, basketActions);
    // On Home the pill floats over the hero; the cart data feeds the instant basket drawer.
    const paint = () => paintHeader(header);
    await paint();
    wixEcomFrontend.onCartChange(paint);
    wixLocationFrontend.onChange(paint);
  }

  if (footer) {
    footer.setAttribute('view', 'footer');
    setData(footer, { routes: ROUTES });
    wire(footer, {
      subscribe: async ({ email }) => {
        let ok = true;
        try {
          await contacts.appendOrCreateContact({ emails: [email] });
        } catch (e) {
          console.warn('[lh] newsletter sign-up failed', e);
          ok = false;
        }
        footer.setAttribute('result', JSON.stringify({ type: 'subscribe', ok, t: Date.now() }));
      },
    });
  }
});
