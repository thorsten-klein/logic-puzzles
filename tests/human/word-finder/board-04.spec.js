// Word Finder, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjcsImwiOiJVVExPU1lNUFNWRU9OT1RQUkVDSExVUk9BRVRBT0VTRE5PQ0JVUkRFQk9QVVJTVUVMIiwidyI6IlBVUlNVRSxMT0NBTCxCT1RILEJVUkRFTixPVVRQVVQsRUNPTk9NWSxTT0xWRSxTUFJFQUQsUk9TRSJ9fQ',
  steps: [
    // 1
    { hint: "Only PURSUE can use the E at F7.\nSo PURSUE goes here.",
      set: [[42,1],[43,1],[44,1],[45,1],[46,1],[47,1]] },
    // 2
    { hint: "So LOCAL goes here.",
      set: [[48,2],[41,2],[34,2],[27,2],[20,2]] },
    // 3
    { hint: "So BOTH goes here.",
      set: [[40,3],[33,3],[26,3],[19,3]] },
    // 4
    { hint: "So BURDEN goes here.",
      set: [[35,4],[36,4],[37,4],[38,4],[39,4],[32,4]] },
    // 5
    { hint: "So OUTPUT goes here.",
      set: [[28,5],[21,5],[14,5],[7,5],[0,5],[1,5]] },
    // 6
    { hint: "Only ECONOMY can use the E at E4.\nSo ECONOMY goes here.",
      set: [[25,6],[18,6],[11,6],[12,6],[13,6],[6,6],[5,6]] },
    // 7
    { hint: "So SOLVE goes here.",
      set: [[4,7],[3,7],[2,7],[9,7],[10,7]] },
    // 8
    { hint: "So SPREAD goes here.",
      set: [[8,8],[15,8],[16,8],[17,8],[24,8],[31,8]] },
    // 9
    { hint: "ROSE fits in only one place.",
      set: [[22,9],[23,9],[30,9],[29,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
