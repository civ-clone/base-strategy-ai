"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAttackerBy = exports.Attacker = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
/**
 * Whether a computer player uses a type of unit to attack rather than defend, where the two strengths don't tell: a rule
 *  set whose units have the one strength for both (Civ IV's) says so here. Where several rules answer, any one is
 *  enough.
 */
class Attacker extends Rule_1.default {
}
exports.Attacker = Attacker;
/** Whether `UnitType` is used to attack: as the rule set says, or else whether it's the stronger for it. */
const isAttackerBy = (ruleRegistry, UnitType, attack, defence) => {
    const answers = ruleRegistry.process(Attacker, UnitType);
    return answers.length > 0 ? answers.some(Boolean) : attack > defence;
};
exports.isAttackerBy = isAttackerBy;
exports.default = Attacker;
//# sourceMappingURL=Attacker.js.map