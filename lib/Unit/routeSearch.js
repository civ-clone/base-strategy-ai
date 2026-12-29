"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routeSearch = void 0;
const Path_1 = require("@civ-clone/core-world-path/Path");
// The routes `unit` has from where it stands, for as long as nothing moves: `undefined` where there's none. A unit shut
//  in by the rules (another's territory, say) on a continent full of targets would search all it can reach for each of
//  them, and find nothing. Once one search has, a target beside none of the tiles it went over has no route either.
const routeSearch = ({ pathFinderRegistry }, unit) => {
    let explored = null;
    return (target) => {
        var _a, _b;
        if (explored !== null &&
            !target.getNeighbours().some((tile) => explored.has(tile))) {
            return undefined;
        }
        const [Finder, ...others] = pathFinderRegistry.entries();
        // What one path finder can't find another might.
        if (Finder === undefined || others.length > 0) {
            return Path_1.default.for(unit, unit.tile(), target, pathFinderRegistry);
        }
        const finder = new Finder(unit, unit.tile(), target), path = finder.generate();
        if (!path) {
            explored = (_b = (_a = finder.explored) === null || _a === void 0 ? void 0 : _a.call(finder)) !== null && _b !== void 0 ? _b : explored;
            return undefined;
        }
        // The first tile is where the unit stands, as `Path.for` drops it.
        path.shift();
        return path;
    };
};
exports.routeSearch = routeSearch;
exports.default = exports.routeSearch;
//# sourceMappingURL=routeSearch.js.map