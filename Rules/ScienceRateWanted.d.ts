import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
export interface ScienceRateState {
  luxuries: number;
  gold: number;
  scienceBias: number;
  turn: number;
}
export declare class ScienceRateWanted extends Rule<
  [Player, ScienceRateState],
  number
> {}
export declare const scienceRateWanted: (
  ruleRegistry: RuleRegistry,
  player: Player,
  state: ScienceRateState
) => number | null;
export default ScienceRateWanted;
