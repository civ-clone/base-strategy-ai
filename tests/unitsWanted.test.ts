import UnitsWanted, { UnitWanted, unitsWanted } from '../Rules/UnitsWanted';
import City from '@civ-clone/core-city/City';
import Effect from '@civ-clone/core-rule/Effect';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';

class Gun extends Unit {}
class Ship extends Unit {}

describe('UnitsWanted', (): void => {
  const city = Object.create(City.prototype) as City,
    offers = [{ unit: Gun, cost: 40, turns: 5 }],
    wantedBy = (...answers: (UnitWanted | null)[]): UnitWanted[] => {
      const rules = new RuleRegistry();

      answers.forEach((answer) =>
        rules.register(new UnitsWanted(new Effect(() => answer)))
      );

      return unitsWanted(rules, city, offers);
    },
    gun = { unit: Gun, need: 2, have: 0, wanted: 1 };

  it('are none with no rule', (): void => {
    expect(wantedBy()).eql([]);
  });

  it('are what each rule asks for that the city could build, until there are enough', (): void => {
    expect(
      wantedBy(gun, null, { ...gun, unit: Ship }, { ...gun, have: 1 })
    ).eql([gun]);
  });

  it('are asked for knowing what the city could build', (): void => {
    const rules = new RuleRegistry(),
      asked: unknown[] = [];

    rules.register(
      new UnitsWanted(
        new Effect((of: City, offered) => {
          asked.push(of === city, offered);

          return null;
        })
      )
    );
    unitsWanted(rules, city, offers);

    expect(asked).eql([true, offers]);
  });
});
