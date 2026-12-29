// Generic: how a unit's routes to one target after another are found, each just as `Path.for` finds it, but without
//  searching again where an earlier search showed there's no route (civ-clone/web-renderer#1133).
import Dependencies from '../Dependencies';
import Path from '@civ-clone/core-world-path/Path';
import PathFinder from '@civ-clone/core-world-path/PathFinder';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

// A path finder that says where a search that found no route went (`simple-world-path`'s `BasePathFinder`).
type Exploring = PathFinder & { explored?: () => ReadonlySet<Tile> | null };

// The routes `unit` has from where it stands, for as long as nothing moves: `undefined` where there's none. A unit shut
//  in by the rules (another's territory, say) on a continent full of targets would search all it can reach for each of
//  them, and find nothing. Once one search has, a target beside none of the tiles it went over has no route either.
export const routeSearch = (
  { pathFinderRegistry }: Dependencies,
  unit: Unit
): ((target: Tile) => Path | undefined) => {
  let explored: ReadonlySet<Tile> | null = null;

  return (target: Tile): Path | undefined => {
    if (
      explored !== null &&
      !target.getNeighbours().some((tile: Tile): boolean => explored!.has(tile))
    ) {
      return undefined;
    }

    const [Finder, ...others] = pathFinderRegistry.entries();

    // What one path finder can't find another might.
    if (Finder === undefined || others.length > 0) {
      return Path.for(unit, unit.tile(), target, pathFinderRegistry);
    }

    const finder: Exploring = new Finder(unit, unit.tile(), target),
      path: Path | undefined = finder.generate();

    if (!path) {
      explored = finder.explored?.() ?? explored;

      return undefined;
    }

    // The first tile is where the unit stands, as `Path.for` drops it.
    path.shift();

    return path;
  };
};

export default routeSearch;
