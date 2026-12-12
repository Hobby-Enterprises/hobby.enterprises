import { ID, sceneEl } from '../scene/ids';
import { makeHotspot } from './hotspot';

/** The framed "Buy Sauce" poster on the left wall: goes to the shop page. */
export function initShop(): void {
  makeHotspot(sceneEl(ID.shopFrame), 'Buy Sauce, tap to shop', () => {
    window.location.href = './shop.html';
  });
}
