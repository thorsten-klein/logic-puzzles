// Word Finder, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjgsImwiOiJNSUxFQ09OVE9SRVVMQVJFRkVOTVZFRVNFVE9SSUZIVEJTRkVVTlRETUlSRVZFT0FMTEtTSVJNRUlGUkVUQVdEIiwidyI6Ik1JTEUsQ09OVEVTVCxERUFELFdBVEVSLEZJTE0sQkVGT1JFLExJU1RFTixNT1RIRVIsUklTSyxSRVZFTlVFLEZPUk1VTEEsRklWRSJ9fQ',
  steps: [
    // 1
    { hint: "Only MILE can use the E at D1.\nSo MILE goes here.",
      set: [[0,1],[1,1],[2,1],[3,1]] },
    // 2
    { hint: "So CONTEST goes here.",
      set: [[4,2],[5,2],[6,2],[7,2],[15,2],[23,2],[31,2]] },
    // 3
    { hint: "So DEAD goes here.",
      set: [[63,3],[55,3],[47,3],[39,3]] },
    // 4
    { hint: "So WATER goes here.",
      set: [[62,4],[61,4],[60,4],[59,4],[58,4]] },
    // 5
    { hint: "So FILM goes here.",
      set: [[57,5],[56,5],[48,5],[40,5]] },
    // 6
    { hint: "Only BEFORE can use the E at C2.\nSo BEFORE goes here.",
      set: [[32,6],[24,6],[16,6],[8,6],[9,6],[10,6]] },
    // 7
    { hint: "LISTEN fits in only one place.",
      set: [[49,7],[41,7],[33,7],[25,7],[17,7],[18,7]] },
    // 8
    { hint: "MOTHER fits in only one place.",
      set: [[54,8],[46,8],[38,8],[30,8],[22,8],[14,8]] },
    // 9
    { hint: "RISK fits in only one place.",
      set: [[53,9],[52,9],[51,9],[50,9]] },
    // 10
    { hint: "REVENUE fits in only one place.",
      set: [[42,10],[43,10],[44,10],[45,10],[37,10],[36,10],[35,10]] },
    // 11
    { hint: "FORMULA fits in only one place.",
      set: [[34,11],[26,11],[27,11],[19,11],[11,11],[12,11],[13,11]] },
    // 12
    { hint: "FIVE fits in only one place.",
      set: [[29,12],[28,12],[20,12],[21,12]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
