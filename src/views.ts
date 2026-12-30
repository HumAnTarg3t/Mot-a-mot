import { element } from './dom';
import { createDrawing } from './drawing';
import { enableDragToPan } from './pan';
import { getLanguage, getRules } from './language';
import { getPlace, getTitle, places, type Building, type NeighbourhoodMap, type PlaceId } from './places';
import { formatRoute, type PlaceMode, type PlaceRoute } from './route';
import { createTopBar } from './top-bar';
import { getWord } from './vocabulary';
import { MapZoom, type MapPosition } from './zoom';

export interface View {
  readonly page: HTMLElement;
  /** Holds the objects. The sign is placed inside it. */
  readonly canvas: HTMLElement;
  /** Scrolls the canvas, when the page itself does not. */
  readonly scroller?: HTMLElement;
  /** Runs once the page is in the document and has a size. */
  readonly onMounted?: () => void;
}

const HINTS: Readonly<Record<PlaceMode, (language: string) => string>> = {
  explore: (language) => `Tap an object to see its name in ${language}.`,
  quiz: (language) => `Choose a level, then answer in ${language}.`,
};

export function createView(route: PlaceRoute, signal: AbortSignal): View {
  const place = getPlace(route.place);
  return place.kind === 'map'
    ? createMapView(place, route, signal)
    : createBuildingView(place, route);
}

function createHeading(place: PlaceId): HTMLElement {
  return element('h1', { lang: getLanguage(), tabindex: '-1' }, getTitle(place));
}

// --- Buildings ---

function createBuildingView({ sections, outdoors }: Building, route: PlaceRoute): View {
  const rooms = element('div', { class: 'rooms' });
  for (const { id, svg, underground } of sections) {
    const name = element(
      'button',
      { type: 'button', lang: getLanguage(), 'data-word': id },
      getWord(id).name,
    );
    const room = element(
      'section',
      { class: 'room' },
      element('h2', {}, name),
      createDrawing('room__scene', svg),
    );
    room.classList.toggle('room--underground', underground === true);
    rooms.append(room);
  }

  const roof = element(
    'div',
    { class: 'roof' },
    element(
      'div',
      { class: 'roof__front' },
      createHeading(route.place),
      element('p', {}, HINTS[route.mode](getRules().name)),
    ),
  );
  const canvas = element('main', { class: `building building--${route.place}` }, roof, rooms);
  canvas.classList.toggle('building--outdoors', outdoors === true);
  const page = element('div', { class: 'page page--building' }, createTopBar(route), canvas);
  return { page, canvas };
}

// --- Neighbourhood ---

/** Remembered so that one returns to the same spot after visiting a building. */
const lastPositions = new Map<PlaceId, MapPosition>();

/** One link for each neighbourhood. */
function createMapTabs(route: PlaceRoute): HTMLElement {
  const tabs = element('nav', { class: 'map-tabs', 'aria-label': 'Neighbourhood' });
  for (const id of Object.keys(places) as PlaceId[]) {
    if (getPlace(id).kind !== 'map') continue;
    const href = formatRoute({ place: id, mode: route.mode });
    const link = element('a', { href, lang: getLanguage() }, getTitle(id));
    if (id === route.place) link.setAttribute('aria-current', 'page');
    tabs.append(link);
  }
  return tabs;
}

function createMapView({ svg, startAt }: NeighbourhoodMap, route: PlaceRoute, signal: AbortSignal): View {
  const canvas = createDrawing('map__canvas', svg);
  const mapWidth = canvas.querySelector('svg')?.getAttribute('viewBox')?.split(' ')[2];
  canvas.style.setProperty('--map-width', mapWidth ?? '2000');
  const scroller = element('main', { class: 'map' }, canvas);
  enableDragToPan(scroller, signal);

  const zoom = new MapZoom(scroller, canvas, () => controls.update(), signal);
  const controls = createZoomControls(zoom);

  const intro = element(
    'div',
    { class: 'map-intro' },
    createHeading(route.place),
    createMapTabs(route),
    element(
      'p',
      {},
      HINTS[route.mode](getRules().name),
      element('span', { class: 'wide-only' }, ' Drag and zoom to look around.'),
    ),
  );
  const page = element(
    'div',
    { class: 'page page--map' },
    createTopBar(route),
    intro,
    element('div', { class: 'map-frame' }, scroller, controls.bar),
  );

  const onMounted = (): void => {
    const lastPosition = lastPositions.get(route.place);
    if (lastPosition) {
      zoom.setPosition(lastPosition);
    } else {
      const start = canvas.querySelector(`[data-word="${startAt}"]`)?.getBoundingClientRect();
      const map = canvas.getBoundingClientRect();
      if (start) {
        zoom.centreOn({
          x: (start.left + start.width / 2 - map.left) / map.width,
          y: (start.top + start.height / 2 - map.top) / map.height,
        });
      }
    }
    controls.update();
    signal.addEventListener('abort', () => {
      lastPositions.set(route.place, zoom.getPosition());
    });
  };
  return { page, canvas, scroller, onMounted };
}

function createZoomControls(zoom: MapZoom): { bar: HTMLElement; update: () => void } {
  const create = (label: string, text: string, action: () => void): HTMLButtonElement => {
    const button = element('button', { type: 'button', 'aria-label': label }, text);
    button.addEventListener('click', action);
    return button;
  };
  const wholeMap = create('Show the whole map', 'Whole map', () => zoom.showWholeMap());
  const zoomOut = create('Zoom out', '−', () => zoom.zoomOut());
  const zoomIn = create('Zoom in', '+', () => zoom.zoomIn());

  return {
    bar: element('div', { class: 'zoom', role: 'group', 'aria-label': 'Zoom' }, wholeMap, zoomOut, zoomIn),
    update: () => {
      wholeMap.disabled = zoom.isWholeMap;
      zoomOut.disabled = zoom.isWholeMap;
      zoomIn.disabled = zoom.isClosest;
    },
  };
}
