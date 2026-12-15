// Word Finder, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjUsImwiOiJBV1lCT0lUQ0FCTE9PQkpLRVRDRUFUU0lNIiwidyI6Ik1JU1RBS0UsT0JKRUNULEJBQlksQ09PTCxXQUlUIn19',
  steps: [
    // 1
    { hint: "No simple step is left. Look for MISTAKE here.",
      set: [[24,1],[23,1],[22,1],[21,1],[20,1],[15,1],[16,1]] },
    // 2
    { hint: "No simple step is left. Look for OBJECT here.",
      set: [[4,2],[9,2],[14,2],[19,2],[18,2],[17,2]] },
    // 3
    { hint: "No simple step is left. Look for BABY here.",
      set: [[13,3],[8,3],[3,3],[2,3]] },
    // 4
    { hint: "No simple step is left. Look for COOL here.",
      set: [[7,4],[12,4],[11,4],[10,4]] },
    // 5
    { hint: "No simple step is left. Look for WAIT here.",
      set: [[1,5],[0,5],[5,5],[6,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
