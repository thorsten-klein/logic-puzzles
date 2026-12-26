// Kanjo, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjQsImciOiIuLi4uMS4uLi4yLi4uLi4uIiwiZiI6IjAwMDAwMDAyODYwMTAxMDAiLCJwcmVzZXQiOiIwMTAwMDAxMDAwMDAwMjAwMDAwMTAxMDAifX0',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at D1.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "Every cell is on a loop. Only a line from left to right fits at C1.",
      set: [[14,2]] },
    // 4
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at D2.",
      set: [[5,2]] },
    // 5
    { hint: "Every cell is on a loop. Only a turn down and left fits at C2.",
      set: [[4,1],[18,1]] },
    // 6
    { hint: "Every cell is on a loop. Only a turn down and left fits at B3.",
      set: [[7,2],[17,2]] },
    // 7
    { hint: "Every cell is on a loop. Only a line from left to right fits at B2.",
      set: [[3,1]] },
    // 8
    { hint: "Every cell is on a loop. Only a turn up and right fits at A2.",
      set: [[16,2]] },
    // 9
    { hint: "Every cell is on a loop. Only a turn down and right fits at A3.",
      set: [[20,1]] },
    // 10
    { hint: "Every cell is on a loop. Only a turn up and right fits at A4.",
      set: [[9,1]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn up and left fits at B4.",
      set: [[10,2]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn up and right fits at C4.",
      set: [[11,1],[22,1]] },
    // 13
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at C3.",
      set: [[8,2]] },
    // 14
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at D3.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
