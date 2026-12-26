// Kanjo, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjUsImciOiIuLi4uMi4uLi4uLi4uLi4uMS4uLi4uLi4uIiwiZiI6IjAyMDAwMDE4YzQwMDIwMDAwMTAwMDhjNDAiLCJwcmVzZXQiOiIwMDAwMDIxMTAwMDAwMDAwMDExMDAxMDAwMDEwMDAwMDEwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[20,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at B1.",
      set: [[1,2]] },
    // 3
    { hint: "Every cell is on a loop. Only a turn down and right fits at C1.",
      set: [[2,1],[22,1]] },
    // 4
    { hint: "Every cell is on a loop. Only a turn down and left fits at E1.",
      set: [[3,1],[24,1]] },
    // 5
    { hint: "Every cell is on a loop. Only a line from left to right fits at D1.",
      set: [[23,2]] },
    // 6
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at B2.",
      set: [[4,2]] },
    // 7
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at A2.",
      set: [[25,1]] },
    // 8
    { hint: "Every cell is on a loop. Only a turn up and right fits at C2.",
      set: [[27,2]] },
    // 9
    { hint: "Every cell is on a loop. Only a line from left to right fits at D2.",
      set: [[28,2]] },
    // 10
    { hint: "Every cell is on a loop. Only a turn up and left fits at E2.",
      set: [[29,2]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn down and left fits at E3.",
      set: [[11,1],[34,1]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn up and right fits at A5.",
      set: [[16,1],[35,1]] },
    // 13
    { hint: "Every cell is on a loop. Only a line from left to right fits at B5.",
      set: [[36,2]] },
    // 14
    { hint: "Every cell is on a loop. Only a line from left to right fits at C5.",
      set: [[37,2]] },
    // 15
    { hint: "Every cell is on a loop. Only a turn up and left fits at E5.",
      set: [[19,1],[39,1]] },
    // 16
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at E4.",
      set: [[15,2]] },
    // 17
    { hint: "Every cell is on a loop. Only a line from left to right fits at D5.",
      set: [[38,2]] },
    // 18
    { hint: "Every cell is on a loop. Only a turn up and left fits at D4.",
      set: [[14,1],[33,1]] },
    // 19
    { hint: "Every cell is on a loop. Only a turn down and right fits at D3.",
      set: [[10,2]] },
    // 20
    { hint: "Every cell is on a loop. Only a turn down and left fits at C3.",
      set: [[9,1]] },
    // 21
    { hint: "Every cell is on a loop. Only a turn up and right fits at C4.",
      set: [[13,2]] },
    // 22
    { hint: "Every cell is on a loop. Only a turn up and left fits at B4.",
      set: [[12,1],[31,1]] },
    // 23
    { hint: "Every cell is on a loop. Only a crossing fits at B3.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
