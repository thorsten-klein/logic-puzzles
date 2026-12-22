// Terra X, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NiwiciI6IjBxMGkwazBhMDUwMzBuMHAwNDBhMDcwZDBqMGgwYjAwMDgwbzBqMDIwcjA5MDgwYzA2MHQwdjBlMGwwZzAxMDEwczBmMG0wdSIsImciOiI0Li4xLjMuMi4uLi4uLi4uLi4uMS4uLi4uLjEuMTYyLiJ9fQ',
  steps: [
    // 1
    { hint: "The dot at the bottom right of E1 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at F2. So F2 is 4.",
      set: [[13,5]] },
    // 2
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0 or 1 at the region at E3. So the region at E3 is 3.",
      set: [[8,4]] },
    // 3
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0, 2, 3, 4, 5 or 6 at the region at D1. So the region at D1 is 1.",
      set: [[10,2]] },
    // 4
    { hint: "The dot at the bottom right of E2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at F3. So F3 is 1.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose the region at A6 is 3. Then:\n(9 steps before)\nThe dot at the bottom right of D4 can not follow the rules with 7 at D5. So D5 is 4.\nThe dot at the bottom right of D4 can not follow the rules with 0, 2, 4, 5 or 6 at E5. So E5 is 1.\nThe dot at the bottom right of E4 can not follow the rules with 4 or 7 at F4. F4 is 0, 2, 5 or 6.\nThe dot at the bottom right of E4 can not follow the rules with 3, 5 or 7 at F5. F5 is 0, 1, 4 or 6.\nThe dot at the bottom right of C5 can not follow the rules with 2, 3, 4, 6, 7 or 8 at D6. So D6 is 5.\nThe dot at the bottom right of D5 can not follow the rules with 1, 3, 4, 5, 6 or 7 at E6. So E6 is 0.\nNow the dot at the bottom right of E5 can not be filled by the rules.\nSo the region at A6 is not 3.\nSo the region at A6 is 0.",
      set: [[1,1]] },
    // 6
    { hint: "The dot at the bottom right of B5 can not follow the rules with 0, 1, 2 or 4 at C5. So C5 is 3.",
      set: [[31,4]] },
    // 7
    { hint: "B4 and the region at A3 (side by side) can not follow the rules with 1 at B4. So B4 is 0.",
      set: [[2,1]] },
    // 8
    { hint: "The dot at the bottom right of A4 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at A5. So A5 is 3.",
      set: [[6,4]] },
    // 9
    { hint: "The dot at the bottom right of B4 can not follow the rules with 0, 2, 3, 4, 5 or 6 at C4. So C4 is 1.",
      set: [[27,2]] },
    // 10
    { hint: "The dot at the bottom right of D4 can not follow the rules with 4 or 6 at E5. So E5 is 1.",
      set: [[21,2]] },
    // 11
    { hint: "The dot at the bottom right of E5 can not follow the rules with 0 or 6 at F5. So F5 is 4.",
      set: [[16,5]] },
    // 12
    { hint: "The dot at the bottom right of E4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at F4. So F4 is 2.",
      set: [[12,3]] },
    // 13
    { hint: "The dot at the bottom right of E5 can not follow the rules with 0, 1, 2, 4, 5, 6, 7 or 8 at E6. So E6 is 3.",
      set: [[22,4]] },
    // 14
    { hint: "Suppose C2 is 2. Then:\nThe dot at the bottom right of B1 can not follow the rules with 6 at B1. B1 is 2 or 4.\nThe dot at the bottom right of B1 can not follow the rules with 7 at C1. C1 is 3 or 5.\nThe dot at the bottom right of B2 can not follow the rules with 3 at B2. So B2 is 1.\nThe dot at the bottom right of B2 can not follow the rules with 6 at B3. So B3 is 4.\nThe dot at the bottom right of B2 can not follow the rules with 5 at C3. So C3 is 3.\nNow the dot at the bottom right of B3 can not be filled by the rules.\nSo C2 is not 2.\nSo C2 is 0.",
      set: [[4,1]] },
    // 15
    { hint: "The dot at the bottom right of C2 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at C3. So C3 is 5.",
      set: [[11,6]] },
    // 16
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 2, 3 or 5 at B3. So B3 is 4.",
      set: [[17,5]] },
    // 17
    { hint: "The dot at the bottom right of B2 can not follow the rules with 0, 2, 3, 4 or 5 at B2. So B2 is 1.",
      set: [[25,2]] },
    // 18
    { hint: "The dot at the bottom right of A2 can not follow the rules with 0, 1, 2, 3, 5, 6, 7 or 8 at A2. So A2 is 4.",
      set: [[23,5]] },
    // 19
    { hint: "The dot at the bottom right of A1 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at B1. So B1 is 4.",
      set: [[18,5]] },
    // 20
    { hint: "The dot at the bottom right of B1 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at C1. So C1 is 5.",
      set: [[20,6]] },
    // 21
    { hint: "The dot at the bottom right of C3 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D4. So D4 is 0.",
      set: [[9,1]] },
    // 22
    { hint: "The dot at the bottom right of C4 can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at D5. So D5 is 6.",
      set: [[14,7]] },
    // 23
    { hint: "The dot at the bottom right of C5 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D6. So D6 is 0.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
