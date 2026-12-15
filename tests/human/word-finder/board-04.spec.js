// Word Finder, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjcsImwiOiJGRU1BTEVNQVJWQVdSRVBLRVNIRVJOTkVSSVdFR05BTUNPTElTRURIVFlTVUNDRUVEIiwidyI6IlNVQ0NFRUQsRkVNQUxFLE1FUkVMWSxUT1dFUixXSElDSCxERVNJR04sTUFOTkVSLFNBVkUsUEFSSyJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Look for SUCCEED here.",
      set: [[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,1]] },
    // 2
    { hint: "No simple step is left. Look for FEMALE here.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2],[5,2]] },
    // 3
    { hint: "No simple step is left. Look for MERELY here.",
      set: [[6,3],[13,3],[20,3],[27,3],[34,3],[41,3]] },
    // 4
    { hint: "No simple step is left. Look for TOWER here.",
      set: [[40,4],[33,4],[26,4],[19,4],[12,4]] },
    // 5
    { hint: "No simple step is left. Look for WHICH here.",
      set: [[11,5],[18,5],[25,5],[32,5],[39,5]] },
    // 6
    { hint: "No simple step is left. Look for DESIGN here.",
      set: [[38,6],[37,6],[36,6],[35,6],[28,6],[21,6]] },
    // 7
    { hint: "No simple step is left. Look for MANNER here.",
      set: [[31,7],[30,7],[29,7],[22,7],[23,7],[24,7]] },
    // 8
    { hint: "No simple step is left. Look for SAVE here.",
      set: [[17,8],[10,8],[9,8],[16,8]] },
    // 9
    { hint: "No simple step is left. Look for PARK here.",
      set: [[14,9],[7,9],[8,9],[15,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
