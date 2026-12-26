// Round Trip, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NiwiYyI6Ii4yMjIuLjIyLi40Li4uLi4zMjAyNS4uLiIsInByZXNldCI6IjAyMDAyMDAwMDAwMjIwMDAyMDAwMDAwMDIwMDAwMDAyMDAwMjAwMTAwMDAwMTAwMDAyMDAwMjAwMDAwMiJ9fQ',
  steps: [
    // 1
    { hint: "Only empty fits at B1.",
      set: [[0,2]] },
    // 2
    { hint: "Only empty fits at A1.",
      set: [[30,2]] },
    // 3
    { hint: "Only empty fits at F6.",
      set: [[29,2]] },
    // 4
    { hint: "Suppose A6 is a turn up and right.\nNow the clues of column A can not be filled by the rules. So A6 is empty.",
      set: [[25,2],[54,2]] },
    // 5
    { hint: "The clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A3. A3 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A4. A4 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a turn up and right at A5. So A5 is empty.",
      set: [[20,2],[48,2]] },
    // 6
    { hint: "The clues of column A can not follow the rules with a line from top to bottom or a turn up and right at A3. A3 is empty or a turn down and right.\nThe clues of column A can not follow the rules with a turn up and right at A4. So A4 is empty.",
      set: [[15,2],[42,2]] },
    // 7
    { hint: "Only empty fits at B4.",
      set: [[43,2]] },
    // 8
    { hint: "The clues of column A can not follow the rules with a turn up and right at A3. So A3 is empty.",
      set: [[10,2],[36,2]] },
    // 9
    { hint: "Only empty fits at A2.",
      set: [[5,2]] },
    // 10
    { hint: "Only empty fits at B3.",
      set: [[37,2]] },
    // 11
    { hint: "Only empty fits at B2.",
      set: [[6,2]] },
    // 12
    { hint: "The clues of column B can not follow the rules with empty at B6. So B6 is a turn up and right.",
      set: [[26,1],[55,1]] },
    // 13
    { hint: "Only a turn down and right fits at B5.",
      set: [[21,1]] },
    // 14
    { hint: "The clues of column C can not follow the rules with a line from left to right or a turn down and left at C5. C5 is a turn up and left or a crossing.\nThe line between C4 and C5 can not follow the rules with a turn up and right at C4. So C4 is a line from top to bottom.",
      set: [[17,2],[50,1]] },
    // 15
    { hint: "The clues of row 5 can not follow the rules with empty, a line from top to bottom, a turn down and right or a turn up and right at D5. D5 is a line from left to right, a turn down and left, a turn up and left or a crossing.\nThe line between C5 and D5 can not follow the rules with a turn up and left at C5. So C5 is a crossing.",
      set: [[22,1],[56,1]] },
    // 16
    { hint: "Only a turn up and left fits at C6.",
      set: [[27,2]] },
    // 17
    { hint: "The clues of column C can not follow the rules with a line from top to bottom at C2. So C2 is a turn down and right.",
      set: [[7,1],[32,2]] },
    // 18
    { hint: "Only empty fits at C1.",
      set: [[2,2]] },
    // 19
    { hint: "The clues of row 1 can not follow the rules with empty at E1. So E1 is a turn down and left.",
      set: [[3,1],[34,1]] },
    // 20
    { hint: "Only a turn down and right fits at D1.",
      set: [[33,1]] },
    // 21
    { hint: "The clues of row 2 can not follow the rules with a crossing at D2. So D2 is a turn up and left.",
      set: [[8,2],[39,2]] },
    // 22
    { hint: "The clues of column E can not follow the rules with a turn up and right at E2. So E2 is a line from top to bottom.",
      set: [[9,2],[40,1]] },
    // 23
    { hint: "Only empty fits at F2.",
      set: [[41,2]] },
    // 24
    { hint: "The clues of column F can not follow the rules with empty at F3. So F3 is a turn down and left.",
      set: [[14,1],[47,1]] },
    // 25
    { hint: "Only a turn up and left fits at F4.",
      set: [[19,1]] },
    // 26
    { hint: "The clues of row 3 can not follow the rules with a turn down and right at D3. So D3 is empty.",
      set: [[13,2],[45,2]] },
    // 27
    { hint: "Only a turn up and right fits at E3.",
      set: [[46,2]] },
    // 28
    { hint: "The clues of row 4 can not follow the rules with a turn down and right at D4. So D4 is empty.",
      set: [[18,2],[51,2]] },
    // 29
    { hint: "Only a turn down and right fits at E4.",
      set: [[52,1]] },
    // 30
    { hint: "The clues of row 5 can not follow the rules with a line from top to bottom at E5. So E5 is a turn up and left.",
      set: [[23,1],[58,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
