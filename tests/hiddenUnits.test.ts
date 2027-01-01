import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { Seen } from '@civ-clone/base-unit-seen/Rules/Seen';
import Unit from '@civ-clone/core-unit/Unit';
import { Warrior } from '@civ-clone/civ1-unit/Units';
import { createMemory } from '../lib/Memory';
import enemyAdjacent from '../lib/Unit/enemyAdjacent';
import { expect } from 'chai';
import surveyTargets from '../lib/Turn/surveyTargets';
import testGame, { knowledge } from './lib/testGame';

describe('units the rules hide', (): void => {
  it('should not be known to whoever’s turn it is, until they are found', async (): Promise<void> => {
    const { addPlayer, addUnit, dependencies, game } = await testGame(
        '25G',
        5,
        5
      ),
      player = addPlayer(),
      other = addPlayer(),
      unit = addUnit(Warrior, player, 2, 2),
      hidden = addUnit(Warrior, other, 3, 3),
      // Out of a tile's sight, and so only the survey's.
      far = addUnit(Warrior, other, 0, 0),
      known = (): [boolean, number] => {
        const memory = createMemory();

        surveyTargets(dependencies, player, memory, knowledge);

        return [
          enemyAdjacent(dependencies, player, unit),
          memory.targets.enemyUnitsToAttack.length,
        ];
      };

    let found = false;

    game.currentPlayers.register(player, other);
    expect(known()).to.deep.equal([true, 2]);

    game.rules.register(
      new Seen(
        new Criterion((unit: Unit): boolean => unit === hidden),
        new Effect((): boolean => found)
      )
    );
    // A survey is kept for its turn.
    game.turn.increment();
    expect(known()).to.deep.equal([false, 1]);

    found = true;
    game.turn.increment();
    expect(known()).to.deep.equal([true, 2]);

    // Their own, in their own turn.
    found = false;
    game.currentPlayers.unregister(player);
    expect(dependencies.unitRegistry.getByTile(hidden.tile())).to.deep.equal([
      hidden,
    ]);
    expect(dependencies.unitRegistry.entries().length).to.equal(3);
    expect(far.destroyed()).to.equal(false);
  });
});
