"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dependenciesFor = exports.createDependencies = void 0;
// Generic: the registries, engine, random number generator and player memory the AI reads and acts through.
const AvailableSpecialistRegistry_1 = require("@civ-clone/core-city/AvailableSpecialistRegistry");
const CityBuildRegistry_1 = require("@civ-clone/core-city-build/CityBuildRegistry");
const CityGrowthRegistry_1 = require("@civ-clone/core-city-growth/CityGrowthRegistry");
const CityImprovementRegistry_1 = require("@civ-clone/core-city-improvement/CityImprovementRegistry");
const CityRegistry_1 = require("@civ-clone/core-city/CityRegistry");
const ClientRegistry_1 = require("@civ-clone/core-client/ClientRegistry");
const Engine_1 = require("@civ-clone/core-engine/Engine");
const GoodyHutRegistry_1 = require("@civ-clone/core-goody-hut/GoodyHutRegistry");
const InteractionRegistry_1 = require("@civ-clone/core-diplomacy/InteractionRegistry");
const PathFinderRegistry_1 = require("@civ-clone/core-world-path/PathFinderRegistry");
const core_pending_effect_1 = require("@civ-clone/core-pending-effect");
const PlayerGovernmentRegistry_1 = require("@civ-clone/core-government/PlayerGovernmentRegistry");
const PlayerResearchRegistry_1 = require("@civ-clone/core-science/PlayerResearchRegistry");
const PlayerTradeRatesRegistry_1 = require("@civ-clone/core-trade-rate/PlayerTradeRatesRegistry");
const PlayerTreasuryRegistry_1 = require("@civ-clone/core-treasury/PlayerTreasuryRegistry");
const PlayerWorldRegistry_1 = require("@civ-clone/core-player-world/PlayerWorldRegistry");
const RequirementRegistry_1 = require("@civ-clone/core-requirement/RequirementRegistry");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const SpecialistRegistry_1 = require("@civ-clone/core-city/SpecialistRegistry");
const StrategyNoteRegistry_1 = require("@civ-clone/core-strategy/StrategyNoteRegistry");
const TerrainFeatureRegistry_1 = require("@civ-clone/core-terrain-feature/TerrainFeatureRegistry");
const TileImprovementRegistry_1 = require("@civ-clone/core-tile-improvement/TileImprovementRegistry");
const TraitRegistry_1 = require("@civ-clone/core-civilization/TraitRegistry");
const Turn_1 = require("@civ-clone/core-turn-based-game/Turn");
const UnitImprovementRegistry_1 = require("@civ-clone/core-unit-improvement/UnitImprovementRegistry");
const UnitRegistry_1 = require("@civ-clone/core-unit/UnitRegistry");
const WorkedTileRegistry_1 = require("@civ-clone/core-city/WorkedTileRegistry");
const MemoryRegistry_1 = require("./MemoryRegistry");
const core_random_1 = require("@civ-clone/core-random");
const view_1 = require("@civ-clone/base-unit-seen/lib/view");
// The module-level singletons, the same defaults `SimpleAIClient`'s constructor has, with any of them replaced.
const createDependencies = (dependencies = {}) => ({
    availableSpecialistRegistry: AvailableSpecialistRegistry_1.instance,
    cityBuildRegistry: CityBuildRegistry_1.instance,
    cityGrowthRegistry: CityGrowthRegistry_1.instance,
    cityImprovementRegistry: CityImprovementRegistry_1.instance,
    cityRegistry: CityRegistry_1.instance,
    clientRegistry: ClientRegistry_1.instance,
    engine: Engine_1.instance,
    goodyHutRegistry: GoodyHutRegistry_1.instance,
    interactionRegistry: InteractionRegistry_1.instance,
    memoryRegistry: MemoryRegistry_1.instance,
    pathFinderRegistry: PathFinderRegistry_1.instance,
    pendingEffectRegistry: core_pending_effect_1.instance,
    playerGovernmentRegistry: PlayerGovernmentRegistry_1.instance,
    playerResearchRegistry: PlayerResearchRegistry_1.instance,
    playerTradeRatesRegistry: PlayerTradeRatesRegistry_1.instance,
    playerTreasuryRegistry: PlayerTreasuryRegistry_1.instance,
    playerWorldRegistry: PlayerWorldRegistry_1.instance,
    randomNumberGenerator: core_random_1.instance,
    requirementRegistry: RequirementRegistry_1.instance,
    ruleRegistry: RuleRegistry_1.instance,
    specialistRegistry: SpecialistRegistry_1.instance,
    strategyNoteRegistry: StrategyNoteRegistry_1.instance,
    terrainFeatureRegistry: TerrainFeatureRegistry_1.instance,
    tileImprovementRegistry: TileImprovementRegistry_1.instance,
    traitRegistry: TraitRegistry_1.instance,
    turn: Turn_1.instance,
    unitImprovementRegistry: UnitImprovementRegistry_1.instance,
    unitRegistry: UnitRegistry_1.instance,
    workedTileRegistry: WorkedTileRegistry_1.instance,
    ...dependencies,
});
exports.createDependencies = createDependencies;
// The game's registries, as the strategies take them. The units are those that whoever's turn it is knows of: where the
//  rules hide some from others (`Seen`: a submarine), a computer player doesn't plan round one it hasn't found, and nor
//  does a player's unit that explores by itself. Where they hide none, that's all of them.
const dependenciesFor = (game) => (0, exports.createDependencies)({
    availableSpecialistRegistry: game.availableSpecialists,
    cityBuildRegistry: game.cityBuilds,
    cityGrowthRegistry: game.cityGrowth,
    cityImprovementRegistry: game.cityImprovements,
    cityRegistry: game.cities,
    clientRegistry: game.clients,
    engine: game.engine,
    goodyHutRegistry: game.goodyHuts,
    interactionRegistry: game.interactions,
    pathFinderRegistry: game.pathFinders,
    pendingEffectRegistry: game.pendingEffects,
    playerGovernmentRegistry: game.playerGovernments,
    playerResearchRegistry: game.playerResearch,
    playerTradeRatesRegistry: game.playerTradeRates,
    playerTreasuryRegistry: game.playerTreasuries,
    playerWorldRegistry: game.playerWorlds,
    randomNumberGenerator: game.rng,
    requirementRegistry: game.requirements,
    ruleRegistry: game.rules,
    specialistRegistry: game.specialists,
    strategyNoteRegistry: game.strategyNotes,
    terrainFeatureRegistry: game.terrainFeatures,
    tileImprovementRegistry: game.tileImprovements,
    traitRegistry: game.traits,
    turn: game.turn,
    unitImprovementRegistry: game.unitImprovements,
    unitRegistry: (0, view_1.unitsSeenBy)(game.units, game.rules, () => { var _a; return (_a = game.currentPlayers.entries()[0]) !== null && _a !== void 0 ? _a : null; }),
    workedTileRegistry: game.workedTiles,
});
exports.dependenciesFor = dependenciesFor;
//# sourceMappingURL=Dependencies.js.map