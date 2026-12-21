'use client';

import GamePage from '../../components/game/GamePage';
import Dashboard from '../../components/lotto/dashboard';
import Tallgenerator from '../../components/lotto/generator';

const Lotto = () => (
  <GamePage
    gameId="lotto"
    theme="theme-lotto"
    title="Lotto 🎰"
    fieldPrefix="lotto"
    Dashboard={Dashboard}
    ExtraSection={Tallgenerator}
    intro={[
      'Norsk Tippings ukentlige lotteri. 7 tall trekkes fra 1–34 hver lørdag, pluss ett tilleggstall. Jackpot krever 7 rette — tilleggstallet gir kun premie for «6 + 1 rette» og kan ikke vinne jackpoten alene.',
      'Vil du ha hjelp til å fylle ut kupongen? Prøv tallgeneratoren lenger ned på siden — den lager opptil 10 rekker basert på tallfrekvensene i perioden du velger.',
    ]}
  />
);
export default Lotto;
