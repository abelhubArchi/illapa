// Coordina la pantalla de carga con la entrada del hero.
let resolve: () => void;
export const introReady = new Promise<void>((r) => (resolve = r));
export const markIntroReady = () => resolve();
