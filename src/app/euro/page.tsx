'use client';

import GamePage from '../../components/game/GamePage';
import Dashboard from '../../components/euro/dashboard';

const Euro = () => (
  <GamePage
    gameId="eurojackpot all"
    theme="theme-euro"
    title="Euro Jackpot 💶"
    fieldPrefix="ej"
    Dashboard={Dashboard}
    intro={[
      'Pan-europeisk lotteri med trekning hver tirsdag og fredag. 5 tall trekkes fra 1–50, pluss 2 stjernetall fra 1–12. Jackpot krever 5 rette + 2 riktige stjernetall.',
      'Spilles i over 18 europeiske land. Jackpoten starter på 10 millioner euro og kan rulle opp til maks 120 millioner euro. Statistikken viser norske omsetnings- og vinnertall. Velg en tidsperiode nedenfor for å laste inn data.',
    ]}
  />
);

export default Euro;
