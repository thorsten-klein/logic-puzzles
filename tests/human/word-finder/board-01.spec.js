// Word Finder, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjQsImwiOiJFQVRTTkFUVFRDSE9JVFlQIiwidyI6IlNUT1AsRU5USVRZLEFUVEFDSCJ9fQ',
  steps: [
    // 1
    { hint: "STOP fits in only one place.",
      set: [[3,1],[7,1],[11,1],[15,1]] },
    // 2
    { hint: "ENTITY fits in only one place.",
      set: [[0,2],[4,2],[8,2],[12,2],[13,2],[14,2]] },
    // 3
    { hint: "ATTACH fits in only one place.",
      set: [[1,3],[2,3],[6,3],[5,3],[9,3],[10,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
