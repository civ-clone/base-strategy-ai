# base-strategy-ai

The generic toolkit computer players' strategies are built on, and standing orders for a player's units. It knows no
ruleset: a ruleset's judgements come in through `Knowledge`. `simple-ai-client` builds its Civ1 strategy pack on it.
See civ-clone/web-renderer#153, #198 and #200.

- `lib/Dependencies`: the registries, engine and random number generator the strategies act through
  (`createDependencies`, and `dependenciesFor(game)` for a game's own).
- `lib/Knowledge`: the ruleset-specific judgements the generic routines defer to, `MartialLawPolicy` among them.
- `lib/Memory`, `lib/MemoryRegistry`: each player's working memory (targets, unit paths, recent moves, uncalmed
  cities), looked up by player.
- `lib/Turn/surveyTargets`: the start-of-turn survey that refills the target board, saved as a `StrategyNote`
  (`simple-ai-client:survey`, kept from before the split so saved games resume).
- `lib/Unit/mission`: `Mission`, `nearest` and `pursue`, how a unit sets off for the nearest target it can reach.
- `lib/Unit/unitTurnContext`, `Strategies/lib/unitTurnContextFor`: what a unit's turn reads once, shared by the unit
  strategies. `unit.actions()` creates `Action`s, whose ids are part of the game's state, so it's read once per turn.
- `lib/actionLookup`, `lib/Unit/orders`, `lib/Unit/reachable`, `Strategies/lib/AIStrategy`,
  `Strategies/lib/isUnitAction`: smaller helpers.

## How a rule set has computer players settle

Seven rules a rule set may answer from its own game, asked by nothing here. With none registered (Civ1's), computer
players settle and build as they always have.

- `Rules/CitySite`: `(player, tile)`, how good a site for a city a tile is, and whether it's a `crowded` one, taken only
  for want of another. Registering any has Settlers go to a site they can reach before they work the land.
- `Rules/TerrainWorkersWanted`: `(player)`, how many of a player's Settlers work the land rather than found cities.
- `Rules/ExplorersWanted`: `(player)`, the most of a player's units out exploring at once.
- `Rules/SettlersFirst`: `(city)`, whether a city builds Settlers before anything but a missing defender.
- `Rules/UnitsWanted`: `(city, offers)`, a unit a city should want beyond those every computer player counts, such as a
  gun, with how much and how many.
- `Rules/Attacker`: `(UnitType)`, whether a type of unit is for attacking rather than defending, where its two strengths
  don't tell.
- `Rules/UnitWorth`: `(city, UnitType, YieldType, strength)`, what a type of unit is worth for attacking or defending,
  to be weighed against its cost, where two weak ones don't make up for a strong one.

## How a rule set has computer players judge a battle

- `Rules/BattleOdds`: `(attacker, defender, attack, defence)`, how likely the attacker is to win, for a rule set whose
  battles don't go as Civilization II's do.

## How a rule set has computer players produce

One more, asked by the shared AI, which spends its treasury as it always has with none registered (Civ1's).

- `Rules/ProductionFunding`: `(city, treasury)`, the shields a computer player pays towards what a city is building this
  turn, and what they cost, in place of buying whole builds. Either may be less than 0, for
  shields the build has no need of, sold back.

`Rules/ScienceRateWanted`, `(player, state)`, is asked the same way for the science rate a computer player sets.

## Standing orders

A standing order runs a strategy for one of a player's units, such as a human player's automated explorer:

- `PlayerActions/UnitOrder`: `new UnitOrder(player, unit)`, the action an order is given. It is never a mandatory
  action, and has ids of its own.
- `Strategies/lib/OrderStrategy`: `interface OrderStrategy { order(action: UnitOrder): boolean }`. `order` is
  synchronous and returns `false` when the unit should be handed back to its player. `findStrategy(registry, Type)`
  finds the game's instance of a strategy, and `isOrderStrategy(strategy)` tells whether it takes orders.
- `lib/Unit/followPath`: `followPath(dependencies, player, memory, knowledge, unit)` walks the unit along its path in
  memory, synchronously, taking only moves (never attacking, capturing or negotiating), and honouring
  `Knowledge#canReturnAfter`. It returns `'arrived'`, `'blocked'` (the path is forgotten), `'threatened'` or
  `'out-of-moves'` (the rest of the path is kept).
- `lib/Unit/giveOrder`: `giveOrder(unit, to, Type)` gives the unit the order of `Type` it has for that tile, if any, and
  says whether that changed anything, so that a strategy doesn't give it the same one again and again.
- `lib/Unit/enemyAdjacent`: `enemyAdjacent(dependencies, player, unit)`, whether another player's unit is on any tile
  the unit can see, the test that wakes a sleeping unit.
