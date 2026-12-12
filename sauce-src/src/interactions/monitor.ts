import { ID, sceneEl } from '../scene/ids';
import { openGameOverlay } from '../ui/gameOverlay';
import { openWikiPage } from '../ui/wikiPage';
import { makeHotspot } from './hotspot';

export function initMonitor(): void {
  makeHotspot(
    sceneEl(ID.monitorWiki),
    'Hobbypedia: Hobby Party details and potluck sign-up',
    openWikiPage,
    { opensDialog: true },
  );
  // The label must contain the visible text ("Hobby Games", "press start") for voice control.
  makeHotspot(sceneEl(ID.monitorGames), 'Hobby Games: press start', openGameOverlay, {
    opensDialog: true,
  });
}
