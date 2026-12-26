// Terra X, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NiwiciI6IjBnMGQwaTBxMHUwMTA5MGswNDBvMHMwYTA1MDMwODByMGowbDBwMHQwbjByMDcwNzBmMDAwMjBjMGgwdjBtMDAwYjBjMDYwZSIsImciOiIwLi40Li4uLjAuLjEuLjMuLjEuMy40OC4uMDEuLi4uNCIsInByZXNldCI6IjAsMCwwLDAsNiw2LDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The dot at the bottom right of E5 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at E6. So E6 is 2.",
      set: [[6,3]] },
    // 2
    { hint: "The dot at the bottom right of B2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at B2. So B2 is 1.",
      set: [[20,2]] },
    // 3
    { hint: "The dot at the bottom right of A2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at A2. So A2 is 0.",
      set: [[9,1]] },
    // 4
    { hint: "The dot at the bottom right of A3 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at B4. So B4 is 1.",
      set: [[29,2]] },
    // 5
    { hint: "The dot at the bottom right of A4 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at A5. So A5 is 9.",
      set: [[15,10]] },
    // 6
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at C4. So C4 is 5.",
      set: [[23,6]] },
    // 7
    { hint: "The dot at the bottom right of B4 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at C5. So C5 is 4.",
      set: [[2,5]] },
    // 8
    { hint: "The dot at the bottom right of C4 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at D3. So the region at D3 is 1.",
      set: [[27,2]] },
    // 9
    { hint: "The dot at the bottom right of D4 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at the region at E4. So the region at E4 is 8.",
      set: [[7,9]] },
    // 10
    { hint: "The dot at the bottom right of C2 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at D2. So D2 is 4.",
      set: [[24,5]] },
    // 11
    { hint: "The dot at the bottom right of C1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at C1. So C1 is 0.",
      set: [[18,1]] },
    // 12
    { hint: "The dot at the bottom right of B1 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at B1. So B1 is 4.",
      set: [[13,5]] },
    // 13
    { hint: "The dot at the bottom right of A1 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at A1. So A1 is 5.",
      set: [[16,6]] },
    // 14
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at E2. So E2 is 2.",
      set: [[28,3]] },
    // 15
    { hint: "The dot at the bottom right of E2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at F2. So F2 is 1.",
      set: [[10,2]] },
    // 16
    { hint: "The dot at the bottom right of D1 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at E1. So E1 is 3.",
      set: [[30,4]] },
    // 17
    { hint: "The dot at the bottom right of E1 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at F1. So F1 is 4.",
      set: [[1,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
