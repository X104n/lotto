'use client';

import GamePage from '../../components/game/GamePage';
import Dashboard from '../../components/viking/dashboard';

const Viking = () => (
  <GamePage
    gameId="vikinglotto"
    theme="theme-viking"
    title="Viking Lotto ⚔️"
    fieldPrefix="vkl"
    Dashboard={Dashboard}
    intro={[
      'Nordisk-baltisk lotteri som trekkes hver onsdag. 6 tall trekkes fra 1–48, pluss ett vikingtall fra 1–5. Jackpot krever 6 rette + riktig vikingtall.',
      'Spilles i ni land: Norge, Sverige, Danmark, Finland, Island, Estland, Latvia, Litauen og Kroatia. Premiepoolen deles på tvers av alle land. Velg en tidsperiode nedenfor for å se trekningstall og statistikk.',
    ]}
  />
);

export default Viking;
