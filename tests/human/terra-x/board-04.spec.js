// Terra X, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NiwiciI6IjBxMHMwYTBqMDAwMDBlMGUwYTAxMDIwaTBmMGYwbDBjMGgwODBvMDQwbjBtMGgwazByMDMwNjBnMGcwZDA3MDcwNTBiMDkwcCIsImciOiI5Li4uLjIuNDA1Li4uMS4uNC4uLi4uLi4wLjkuOCIsInByZXNldCI6IjAsMiwwLDIsNSwwLDAsMCwwLDAsMCwwLDcsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The dot at the bottom right of D1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D1. So D1 is 0.\nThe dot at the bottom right of D1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at E2. So E2 is 0.",
      set: [[2,1]] },
    // 2
    { hint: "The dot at the bottom right of B5 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at C5. So C5 is 3.",
      set: [[6,4]] },
    // 3
    { hint: "The dot at the bottom right of C5 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D6. So D6 is 1.",
      set: [[11,2]] },
    // 4
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at the region at E3. So the region at E3 is 3.",
      set: [[17,4]] },
    // 5
    { hint: "The dot at the bottom right of E2 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at F2. So F2 is 7.",
      set: [[18,8]] },
    // 6
    { hint: "The dot at the bottom right of D1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D1. So D1 is 0.",
      set: [[19,1]] },
    // 7
    { hint: "The dot at the bottom right of E4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at F4. So F4 is 2.",
      set: [[20,3]] },
    // 8
    { hint: "The dot at the bottom right of B4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at C4. So C4 is 2.",
      set: [[23,3]] },
    // 9
    { hint: "The dot at the bottom right of C4 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D4. So D4 is 1.",
      set: [[22,2]] },
    // 10
    { hint: "The dot at the bottom right of C3 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at C3. So C3 is 1.",
      set: [[21,2]] },
    // 11
    { hint: "The dot at the bottom right of C2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at the region at C1. So the region at C1 is 2.",
      set: [[10,3]] },
    // 12
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at the region at A3. So the region at A3 is 3.",
      set: [[15,4]] },
    // 13
    { hint: "The dot at the bottom right of B2 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at the region at A2. So the region at A2 is 4.",
      set: [[14,5]] },
    // 14
    { hint: "The dot at the bottom right of E5 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at F6. So F6 is 0.",
      set: [[25,1]] },
    // 15
    { hint: "The dot at the bottom right of A4 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at A5. So A5 is 5.",
      set: [[27,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
