// Word Finder, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjYsImwiOiJPQ09WRVNVTkRTUlRURUVQVE9EUk5EQUxPVFRGTEVPUlNBRU4iLCJ3IjoiU1RPTEVOLE9VVERPT1IsQ09WRVIsRUFTVCxUUkVORCxTUEVORCxGTEFUIn19',
  steps: [
    // 1
    { hint: "STOLEN fits in only one place.",
      set: [[5,1],[11,1],[17,1],[23,1],[29,1],[35,1]] },
    // 2
    { hint: "OUTDOOR fits in only one place.",
      set: [[0,2],[6,2],[12,2],[18,2],[24,2],[30,2],[31,2]] },
    // 3
    { hint: "COVER fits in only one place.",
      set: [[1,3],[2,3],[3,3],[4,3],[10,3]] },
    // 4
    { hint: "EAST fits in only one place.",
      set: [[34,4],[33,4],[32,4],[26,4]] },
    // 5
    { hint: "TREND fits in only one place.",
      set: [[25,5],[19,5],[13,5],[7,5],[8,5]] },
    // 6
    { hint: "SPEND fits in only one place.",
      set: [[9,6],[15,6],[14,6],[20,6],[21,6]] },
    // 7
    { hint: "FLAT fits in only one place.",
      set: [[27,7],[28,7],[22,7],[16,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
