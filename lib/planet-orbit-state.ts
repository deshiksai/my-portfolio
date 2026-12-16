export const ORBIT_SLOTS = 8;

export const planetOrbitState = {
  inWork: false,
  activeIndex: 0,
  dragYaw: 0,
};

const listeners = new Set<() => void>();

export const setPlanetWorkState = (
  inWork: boolean,
  activeIndex: number
): void => {
  const changed =
    planetOrbitState.inWork !== inWork ||
    planetOrbitState.activeIndex !== activeIndex;
  planetOrbitState.inWork = inWork;
  planetOrbitState.activeIndex = activeIndex;
  if (changed) {
    for (const notify of listeners) notify();
  }
};

export const addPlanetDragYaw = (delta: number): void => {
  planetOrbitState.dragYaw += delta;
};

export const resetPlanetDragYaw = (): void => {
  planetOrbitState.dragYaw = 0;
};
