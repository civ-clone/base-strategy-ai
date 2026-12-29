import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';

// What a computer player's science rate is worked out from. Rates are in tenths.
export interface ScienceRateState {
  // The luxuries it has settled on: science and tax share what they leave.
  luxuries: number;
  // Its treasury.
  gold: number;
  // How far its leader leans towards science, in tenths.
  scienceBias: number;
  turn: number;
}

// The science rate, in tenths, the rule set has `Player` set for the turn ahead: the most any rule says. With no rule
//  (Civ1's), the computer players work it out themselves. Not asked of a player that has stopped researching.
export class ScienceRateWanted extends Rule<
  [Player, ScienceRateState],
  number
> {}

// The rate the rules want for `player`, from nothing to what the luxuries leave, or `null` with none.
export const scienceRateWanted = (
  ruleRegistry: RuleRegistry,
  player: Player,
  state: ScienceRateState
): number | null => {
  const wanted = ruleRegistry.process(ScienceRateWanted, player, state);

  return wanted.length > 0
    ? Math.max(0, Math.min(10 - state.luxuries, Math.max(...wanted)))
    : null;
};

export default ScienceRateWanted;
