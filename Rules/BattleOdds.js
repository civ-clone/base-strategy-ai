"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.battleOdds = exports.BattleOdds = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How likely `attacker` is to beat `defender`, from 0 to 1, at the strengths they'd fight at, as a computer player is to
//  see it: for a rule set that knows its own odds. 0 is an attack it's never to make. With no rule, the shared AI works
//  them out as Civilization II's battles go.
class BattleOdds extends Rule_1.default {
}
exports.BattleOdds = BattleOdds;
// What the rules make of the battle, or `null` with none to say.
const battleOdds = (ruleRegistry, attacker, defender, attack, defence) => {
    var _a;
    return ruleRegistry.get(BattleOdds).length === 0
        ? null
        : (_a = ruleRegistry.process(BattleOdds, attacker, defender, attack, defence)[0]) !== null && _a !== void 0 ? _a : null;
};
exports.battleOdds = battleOdds;
exports.default = BattleOdds;
//# sourceMappingURL=BattleOdds.js.map