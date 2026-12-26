// Round Trip, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NiwiYyI6Ii40MjQuLjAuLi4wLi4uLi4uMi4uMjQzLiIsInByZXNldCI6IjAwMDAwMDAxMTAwMDAwMDAwMDAwMDIwMDIwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMjAxMDAwMjAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Only a line from left to right fits at D2.",
      set: [[33,2]] },
    // 2
    { hint: "Only empty fits at C5.",
      set: [[22,2]] },
    // 3
    { hint: "Only a line from top to bottom fits at E5.",
      set: [[23,2]] },
    // 4
    { hint: "The clues of row 1 can not follow the rules with a line from left to right or a turn down and left at B1. B1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a line from left to right or a turn down and left at C1. C1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a line from left to right at D1. So D1 is empty.",
      set: [[2,2],[3,2]] },
    // 5
    { hint: "The clues of row 1 can not follow the rules with a line from left to right or a turn down and left at B1. B1 is empty or a turn down and right.\nThe clues of row 1 can not follow the rules with a turn down and left at C1. So C1 is empty.",
      set: [[1,2],[32,2]] },
    // 6
    { hint: "The clues of row 1 can not follow the rules with a turn down and left at B1. So B1 is empty.",
      set: [[0,2],[31,2]] },
    // 7
    { hint: "Only empty fits at A1.",
      set: [[30,2]] },
    // 8
    { hint: "The clues of row 1 can not follow the rules with a turn down and left at F1. So F1 is empty.",
      set: [[4,2],[35,2]] },
    // 9
    { hint: "Only empty fits at E1.",
      set: [[34,2]] },
    // 10
    { hint: "The clues of row 2 can not follow the rules with a turn down and right at A2. So A2 is empty.",
      set: [[5,2],[36,2]] },
    // 11
    { hint: "The clues of column D can not follow the rules with empty, a line from left to right, a turn down and right or a turn down and left at D4. D4 is a line from top to bottom, a turn up and right, a turn up and left or a crossing.\nThe clues of column D can not follow the rules with empty at D5. So D5 is a line from top to bottom.",
      set: [[51,1],[57,1]] },
    // 12
    { hint: "The clues of row 4 can not follow the rules with empty or a turn up and left at C4. C4 is a line from left to right or a turn up and right.\nThe clues of column D can not follow the rules with a turn down and right or a turn down and left at D4. D4 is a line from top to bottom or a crossing.\nThe line between C4 and D4 can not follow the rules with a line from top to bottom at D4. So D4 is a crossing.",
      set: [[17,1],[18,1],[45,1]] },
    // 13
    { hint: "The clues of column E can not follow the rules with a crossing at E4. So E4 is a turn down and left.",
      set: [[19,2],[46,2]] },
    // 14
    { hint: "The clues of row 4 can not follow the rules with a turn down and right or a turn up and right at A4. A4 is empty or a line from top to bottom.\nThe clues of row 4 can not follow the rules with empty, a line from top to bottom, a turn down and left or a turn up and left at B4. B4 is a line from left to right, a turn down and right, a turn up and right or a crossing.\nThe line between B4 and C4 can not follow the rules with a turn up and right at C4. So C4 is a line from left to right.",
      set: [[16,1],[44,2]] },
    // 15
    { hint: "The clues of column C can not follow the rules with empty or a line from left to right at C3. C3 is a turn up and right or a turn up and left.\nThe line between C2 and C3 can not follow the rules with a line from left to right at C2. So C2 is a turn down and right.",
      set: [[6,2],[38,1]] },
    // 16
    { hint: "Only empty fits at B2.",
      set: [[37,2]] },
    // 17
    { hint: "The clues of row 2 can not follow the rules with a turn down and left at E2. So E2 is a line from left to right.",
      set: [[9,1],[40,2]] },
    // 18
    { hint: "Only a turn down and left fits at F2.",
      set: [[41,1]] },
    // 19
    { hint: "The clues of column F can not follow the rules with a line from top to bottom at F3. So F3 is a turn up and left.",
      set: [[14,1],[47,2]] },
    // 20
    { hint: "Only a line from left to right fits at E3.",
      set: [[13,1]] },
    // 21
    { hint: "Only a turn down and right fits at D3.",
      set: [[12,2]] },
    // 22
    { hint: "Only a turn up and left fits at C3.",
      set: [[11,1]] },
    // 23
    { hint: "Only empty fits at F4.",
      set: [[53,2]] },
    // 24
    { hint: "Only empty fits at F5.",
      set: [[59,2]] },
    // 25
    { hint: "Only empty fits at F6.",
      set: [[29,2]] },
    // 26
    { hint: "Only a turn up and left fits at E6.",
      set: [[28,1]] },
    // 27
    { hint: "Only a turn up and right fits at D6.",
      set: [[27,2]] },
    // 28
    { hint: "Only empty fits at C6.",
      set: [[26,2]] },
    // 29
    { hint: "The clues of row 3 can not follow the rules with a turn down and right at A3. So A3 is empty.",
      set: [[10,2],[42,2]] },
    // 30
    { hint: "Only a turn down and right fits at B3.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
