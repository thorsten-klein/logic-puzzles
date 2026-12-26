// Kanjo, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjYsImciOiIuLi4uLi4uLi4uLi4uLjEuLi4uLi4uLi4yLi4uLi4uLi4uLjMiLCJmIjoiMDAwODQwODQwMjIwOGM0OTcwMDhjNDEwMDg0OGM0MDAwODQwIiwicHJlc2V0IjoiMDAxMTAxMTAwMDExMDEwMTExMDAwMTIxMTAwMDEwMDAwMjAwMDIwMTEwMDAwMDEwMjAwMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at F1.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "Every cell is on a loop. Only a line from left to right fits at E1.",
      set: [[34,2]] },
    // 4
    { hint: "Every cell is on a loop. Only a turn up and right fits at A2.",
      set: [[36,2]] },
    // 5
    { hint: "Every cell is on a loop. Only a line from left to right fits at B2.",
      set: [[31,2]] },
    // 6
    { hint: "Every cell is on a loop. Only a line from left to right fits at B1.",
      set: [[1,1]] },
    // 7
    { hint: "Every cell is on a loop. Only a line from left to right fits at C1.",
      set: [[32,2]] },
    // 8
    { hint: "Every cell is on a loop. Only a turn down and right fits at A3.",
      set: [[42,1]] },
    // 9
    { hint: "Every cell is on a loop. Only a line from left to right fits at B3.",
      set: [[43,2]] },
    // 10
    { hint: "Every cell is on a loop. Only a crossing fits at E3.",
      set: [[14,1]] },
    // 11
    { hint: "Every cell is on a loop. Only a line from left to right fits at B4.",
      set: [[49,2]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn down and right fits at A5.",
      set: [[20,1],[54,1]] },
    // 13
    { hint: "Every cell is on a loop. Only a line from left to right fits at B5.",
      set: [[55,2]] },
    // 14
    { hint: "Every cell is on a loop. Only a turn down and left fits at C5.",
      set: [[50,2]] },
    // 15
    { hint: "Every cell is on a loop. Only a line from left to right fits at C4.",
      set: [[44,2]] },
    // 16
    { hint: "Every cell is on a loop. Only a turn up and right fits at A6.",
      set: [[25,1]] },
    // 17
    { hint: "Every cell is on a loop. Only a line from left to right fits at B6.",
      set: [[26,1]] },
    // 18
    { hint: "Every cell is on a loop. Only a turn up and left fits at C6.",
      set: [[27,2]] },
    // 19
    { hint: "Every cell is on a loop. Only a turn up and right fits at D6.",
      set: [[57,1]] },
    // 20
    { hint: "Every cell is on a loop. Only a turn down and right fits at D5.",
      set: [[51,2]] },
    // 21
    { hint: "Every cell is on a loop. Only a turn up and left fits at F6.",
      set: [[29,1],[59,1]] },
    // 22
    { hint: "Every cell is on a loop. Only a turn down and left fits at F5.",
      set: [[53,2]] },
    // 23
    { hint: "Every cell is on a loop. Only a turn up and left fits at F4.",
      set: [[19,1],[47,1]] },
    // 24
    { hint: "Every cell is on a loop. Only a turn down and left fits at F3.",
      set: [[41,2]] },
    // 25
    { hint: "Every cell is on a loop. Only a turn up and left fits at F2.",
      set: [[9,1]] },
    // 26
    { hint: "Every cell is on a loop. Only a turn down and right fits at E2.",
      set: [[8,2]] },
    // 27
    { hint: "Every cell is on a loop. Only a turn down and left fits at D2.",
      set: [[7,1]] },
    // 28
    { hint: "Every cell is on a loop. Only a line from left to right fits at C2.",
      set: [[38,2]] },
    // 29
    { hint: "Every cell is on a loop. Only a line from left to right fits at C3.",
      set: [[12,1]] },
    // 30
    { hint: "Every cell is on a loop. Only a crossing fits at D3.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
