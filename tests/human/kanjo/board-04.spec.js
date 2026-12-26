// Kanjo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjYsImciOiIuLjIuLi4uLi4uLi4xLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4iLCJmIjoiMDIyMDAwODU5NjIwODY4NTEwODUyYTYwMDAzOTUwMDAxODQwIiwicHJlc2V0IjoiMDAwMTAxMDEwMDEwMTAwMTAwMTAwMDAxMDAwMDEwMDExMjAwMDAwMTEwMDEwMDAwMDAxMTEwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at B1.",
      set: [[1,2]] },
    // 3
    { hint: "Every cell is on a loop. Only a turn down and right fits at C1.",
      set: [[2,1]] },
    // 4
    { hint: "Every cell is on a loop. Only a turn down and left fits at F1.",
      set: [[4,1],[35,1]] },
    // 5
    { hint: "Every cell is on a loop. Only a line from left to right fits at E1.",
      set: [[34,2]] },
    // 6
    { hint: "Every cell is on a loop. Only a turn up and right fits at A2.",
      set: [[36,2]] },
    // 7
    { hint: "Every cell is on a loop. Only a turn down and left fits at D2.",
      set: [[8,2]] },
    // 8
    { hint: "Every cell is on a loop. Only a turn down and right fits at E2.",
      set: [[9,1]] },
    // 9
    { hint: "Every cell is on a loop. Only a turn up and left fits at F2.",
      set: [[41,2]] },
    // 10
    { hint: "Every cell is on a loop. Only a turn down and right fits at A3.",
      set: [[42,1]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn down and left fits at F3.",
      set: [[14,1],[47,1]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn up and right fits at A4.",
      set: [[48,2]] },
    // 13
    { hint: "Every cell is on a loop. Only a turn down and right fits at A5.",
      set: [[20,1],[54,1]] },
    // 14
    { hint: "Every cell is on a loop. Only a turn up and right fits at A6.",
      set: [[25,1]] },
    // 15
    { hint: "Every cell is on a loop. Only a turn up and left fits at F6.",
      set: [[29,1],[59,1]] },
    // 16
    { hint: "Every cell is on a loop. Only a line from left to right fits at E6.",
      set: [[58,2]] },
    // 17
    { hint: "Every cell is on a loop. Only a turn up and left fits at E5.",
      set: [[24,2]] },
    // 18
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at F5.",
      set: [[53,1]] },
    // 19
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at F4.",
      set: [[19,2]] },
    // 20
    { hint: "Every cell is on a loop. Only a turn down and left fits at E4.",
      set: [[46,2]] },
    // 21
    { hint: "Every cell is on a loop. Only a turn up and right fits at E3.",
      set: [[13,2]] },
    // 22
    { hint: "Every cell is on a loop. Only a turn up and left fits at D3.",
      set: [[45,2]] },
    // 23
    { hint: "Every cell is on a loop. Only a turn down and right fits at D4.",
      set: [[17,2]] },
    // 24
    { hint: "The loop through B2 can not follow the rules with a turn up and left at B2. So B2 is a crossing.",
      set: [[6,1],[37,1]] },
    // 25
    { hint: "Every cell is on a loop. Only a crossing fits at C2.",
      set: [[38,1]] },
    // 26
    { hint: "Every cell is on a loop. Only a crossing fits at B3.",
      set: [[11,1]] },
    // 27
    { hint: "Every cell is on a loop. Only a crossing fits at C3.",
      set: [[44,1]] },
    // 28
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at C4.",
      set: [[16,2]] },
    // 29
    { hint: "Every cell is on a loop. Only a turn up and left fits at B4.",
      set: [[49,2]] },
    // 30
    { hint: "The loop through D5 can not follow the rules with a turn up and right at D5. So D5 is a crossing.",
      set: [[22,1],[57,1]] },
    // 31
    { hint: "Every cell is on a loop. Only a crossing fits at C5.",
      set: [[21,1]] },
    // 32
    { hint: "Every cell is on a loop. Only a line from left to right fits at B5.",
      set: [[55,2]] },
    // 33
    { hint: "Every cell is on a loop. Only a line from left to right fits at B6.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
