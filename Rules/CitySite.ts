import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Tile from '@civ-clone/core-world/Tile';

// How good a site for a city a tile is.
export interface CitySiteWorth {
  // The higher the better. A tile worth 0 or less is no site.
  worth: number;
  // Whether it's a site only for want of a better one: too near another city, say. A player's Settlers take one only
  //  when they can reach no site that isn't.
  crowded: boolean;
}

// How good a site for one of `Player`'s cities `Tile` is, by the rule set's own reckoning (Civ2's fertility and the
//  distance to the nearest city). The best answer counts. A rule set that registers any judges every site by them, and
//  has its computer players' Settlers go to a site they can reach before working the land; with none (Civ1's), the
//  computer players judge sites themselves, as they always have.
//
// It's asked of every tile a player knows at the start of each of its turns, so it should be quick to answer.
export class CitySite extends Rule<[Player, Tile], CitySiteWorth> {}

// Whether the rule set judges city sites itself.
export const judgesCitySites = (ruleRegistry: RuleRegistry): boolean =>
  ruleRegistry.get(CitySite).length > 0;

// What the `CitySite` rules make of `tile` for `player`: the best worth above 0, one that isn't crowded before one that
//  is, or `null` where it's no site by any of them (or there are none: ask `judgesCitySites` first).
export const citySiteWorth = (
  ruleRegistry: RuleRegistry,
  player: Player,
  tile: Tile
): CitySiteWorth | null =>
  ruleRegistry
    .process(CitySite, player, tile)
    .reduce(
      (best: CitySiteWorth | null, site: CitySiteWorth) =>
        site.worth > 0 &&
        (best === null ||
          (best.crowded && !site.crowded) ||
          (best.crowded === site.crowded && site.worth > best.worth))
          ? site
          : best,
      null
    );

export default CitySite;
