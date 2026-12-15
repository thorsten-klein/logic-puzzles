// Word Finder, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjUsImwiOiJTSEFSUEZOTVVMVU5FQk9OREFUQ09JR0VSIiwidyI6IlJFR0lPTixTSEFSUCxDT0xVTU4sRlVORCxCRUFUIn19',
  steps: [
    // 1
    { hint: "So REGION goes here.",
      set: [[24,1],[23,1],[22,1],[21,1],[20,1],[15,1]] },
    // 2
    { hint: "SHARP fits in only one place.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2]] },
    // 3
    { hint: "COLUMN fits in only one place.",
      set: [[19,3],[14,3],[9,3],[8,3],[7,3],[6,3]] },
    // 4
    { hint: "FUND fits in only one place.",
      set: [[5,4],[10,4],[11,4],[16,4]] },
    // 5
    { hint: "BEAT fits in only one place.",
      set: [[13,5],[12,5],[17,5],[18,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
