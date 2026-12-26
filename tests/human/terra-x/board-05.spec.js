// Terra X, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NywiciI6IjB2MGowejBnMDAwbDB0MHYwajA0MHAwazBrMTAxMTByMGgwNTAxMG0wZTBzMGkwaDA3MDEwbTB3MG4wbjAyMDkwYjB5MHUwbzBkMDIwNjA4MHkwMzBjMGQxMjBxMGYweDBhIiwiZyI6Ii43MzIuMC4uLi4uLjA5NTAuLjIuLjQuLjUuLi40LjUuLi4uLi4uLiIsInByZXNldCI6IjgsMCwwLDAsNiwwLDUsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNCwwLDAsNCwwIn19',
  steps: [
    // 1
    { hint: "The dot at the bottom right of E4 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at F3. So the region at F3 is 0.\nThe dot at the bottom right of E4 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at E5. So E5 is 0.",
      set: [[11,1]] },
    // 2
    { hint: "The dot at the bottom right of D4 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D5. So D5 is 1.",
      set: [[9,2]] },
    // 3
    { hint: "The dot at the bottom right of D5 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at E6. So E6 is 5.",
      set: [[8,6]] },
    // 4
    { hint: "The dot at the bottom right of C4 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at the region at C3. So the region at C3 is 4.",
      set: [[17,5]] },
    // 5
    { hint: "The dot at the bottom right of E4 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at F3. So the region at F3 is 0.",
      set: [[22,1]] },
    // 6
    { hint: "The dot at the bottom right of B4 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at A5. So the region at A5 is 1.",
      set: [[23,2]] },
    // 7
    { hint: "The dot at the bottom right of C2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D2. So D2 is 1.",
      set: [[25,2]] },
    // 8
    { hint: "The dot at the bottom right of D2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at the region at E2. So the region at E2 is 2.",
      set: [[20,3]] },
    // 9
    { hint: "The dot at the bottom right of D1 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D1. So D1 is 0.",
      set: [[16,1]] },
    // 10
    { hint: "The dot at the bottom right of D6 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D7. So D7 is 1.",
      set: [[26,2]] },
    // 11
    { hint: "The dot at the bottom right of A3 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at B3. So B3 is 1.",
      set: [[27,2]] },
    // 12
    { hint: "The dot at the bottom right of B2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at B1. So the region at B1 is 0.",
      set: [[19,1]] },
    // 13
    { hint: "The dot at the bottom right of A2 can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at the region at A1. So the region at A1 is 6.",
      set: [[31,7]] },
    // 14
    { hint: "The dot at the bottom right of F4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at G4. So G4 is 2.",
      set: [[32,3]] },
    // 15
    { hint: "The dot at the bottom right of E6 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at F7. So F7 is 2.",
      set: [[33,3]] },
    // 16
    { hint: "The dot at the bottom right of F6 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at G7. So G7 is 3.",
      set: [[10,4]] },
    // 17
    { hint: "The dot at the bottom right of C1 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at C1. So C1 is 4.",
      set: [[35,5]] },
    // 18
    { hint: "The dot at the bottom right of F2 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at G2. So G2 is 3.",
      set: [[36,4]] },
    // 19
    { hint: "The dot at the bottom right of F1 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at G1. So G1 is 1.",
      set: [[29,2]] },
    // 20
    { hint: "The dot at the bottom right of C6 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at C7. So C7 is 2.",
      set: [[38,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
