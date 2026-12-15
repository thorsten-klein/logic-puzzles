// Word Finder, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjYsImwiOiJMTFlDTUVPRUdBRVJHRVJFWFRJTlRSQVBDQUxETk9TSVhUSEIiLCJ3IjoiU0lYVEgsQk9ORCxMT0dJQ0FMLFBBUlRORVIsRVhUUkVNRSxMRUdBQ1kifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Look for SIXTH here.",
      set: [[30,1],[31,1],[32,1],[33,1],[34,1]] },
    // 2
    { hint: "No simple step is left. Look for BOND here.",
      set: [[35,2],[29,2],[28,2],[27,2]] },
    // 3
    { hint: "No simple step is left. Look for LOGICAL here.",
      set: [[0,3],[6,3],[12,3],[18,3],[24,3],[25,3],[26,3]] },
    // 4
    { hint: "No simple step is left. Look for PARTNER here.",
      set: [[23,4],[22,4],[21,4],[20,4],[19,4],[13,4],[14,4]] },
    // 5
    { hint: "No simple step is left. Look for EXTREME here.",
      set: [[15,5],[16,5],[17,5],[11,5],[5,5],[4,5],[10,5]] },
    // 6
    { hint: "No simple step is left. Look for LEGACY here.",
      set: [[1,6],[7,6],[8,6],[9,6],[3,6],[2,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
