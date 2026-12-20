'use client';

import GamePage from '../../components/game/GamePage';
import Dashboard from '../../components/lotto/dashboard';

const Lotto = () => (
  <GamePage
    gameId="lotto"
    theme="theme-lotto"
    title="Lotto 🎰"
    fieldPrefix="lotto"
    Dashboard={Dashboard}
    intro={[
      'Norsk Tippings ukentlige lotteri. 7 tall trekkes fra 1–34 hver lørdag, pluss ett tilleggstall. Jackpot krever 7 rette — tilleggstallet gir kun premie for «6 + 1 rette» og kan ikke vinne jackpoten alene.',
    ]}
  />
);

export default Lotto;
