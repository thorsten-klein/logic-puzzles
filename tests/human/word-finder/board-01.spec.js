// Word Finder, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjQsImwiOiJJREVTU05BTEVEUkxCV09EIiwidyI6IkJFU0lERVMsTEFORCxXT1JMRCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Look for BESIDES here.",
      set: [[12,1],[8,1],[4,1],[0,1],[1,1],[2,1],[3,1]] },
    // 2
    { hint: "No simple step is left. Look for LAND here.",
      set: [[7,2],[6,2],[5,2],[9,2]] },
    // 3
    { hint: "No simple step is left. Look for WORLD here.",
      set: [[13,3],[14,3],[10,3],[11,3],[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
