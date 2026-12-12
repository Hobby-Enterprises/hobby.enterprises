import './styles/base.css';
import './styles/scene.css';
import './styles/overlays.css';
import roomSvg from './scene/room.svg?raw';
import { ID, sceneEl } from './scene/ids';
import { clearFloppies, initDesk } from './interactions/desk';
import { initDog } from './interactions/dog';
import { cleanUp, initFridge } from './interactions/fridge';
import { makeHotspot, onFirstInteraction, setHotspotHidden } from './interactions/hotspot';
import { initMonitor } from './interactions/monitor';
import { initShop } from './interactions/shop';
import { initDayNight } from './scene/daynight';
import { initOutlet } from './interactions/outlet';
import { pauseWhenHidden } from './util/random';

const stage = document.querySelector<HTMLElement>('#stage');
if (stage) {
  stage.innerHTML = roomSvg;
  pauseWhenHidden(stage.querySelector('svg')!);

  initMonitor();
  initDesk();
  initShop();
  initDayNight();
  initOutlet();
  initDog();
  initFridge(showCleanUp);

  // The doormat says "Tap around the room!" until the first tap, then fades. Once there's a
  // spill it comes back as a "clean up" button.
  const hint = sceneEl(ID.hint);
  hint.setAttribute('aria-hidden', 'true');
  hint.classList.add('is-intro'); // glow and bounce a few times (scene.css)
  onFirstInteraction(() => hint.classList.add('is-gone'));
}

let cleanUpReady = false;
function showCleanUp(): void {
  const hint = sceneEl(ID.hint);
  const title = sceneEl<SVGTextElement>(ID.hintText);
  title.textContent = 'Clean up this mess.';
  title.setAttribute('y', '659'); // one line, centred in the box
  sceneEl<SVGTextElement>(ID.hintSub).textContent = '';
  if (!cleanUpReady) {
    cleanUpReady = true;
    makeHotspot(hint, 'Clean up this mess', async () => {
      setHotspotHidden(hint, true);
      clearFloppies();
      await cleanUp();
    });
  }
  setHotspotHidden(hint, false);
}
