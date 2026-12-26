// Terra X, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NSwiciI6IjAyMGIwNDAxMGYwMzBqMDQwNTBkMGgwODBpMDAwMDBjMDkwNzBhMDYwYzA5MGUwYTBnIiwiZyI6Ii4xLi4uLjUuMTAuNTEuMjAyLjAuIn19',
  steps: [
    // 1
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at C4. So C4 is 9.",
      set: [[7,10]] },
    // 2
    { hint: "The dot at the bottom right of A3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at A3. So A3 is 8.",
      set: [[17,9]] },
    // 3
    { hint: "The dot at the bottom right of C3 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at the region at D3. the region at D3 is 0 or 1.\nThe region at D3 and C3 (side by side) can not follow the rules with 0 at the region at D3. So the region at D3 is 1.",
      set: [[0,2]] },
    // 4
    { hint: "The dot at the bottom right of C3 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at the region at D4. So the region at D4 is 0.",
      set: [[10,1]] },
    // 5
    { hint: "The dot at the bottom right of A2 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at A2. A2 is 0 or 1.\nThe dot at the bottom right of A2 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at B2. B2 is 0 or 1.\nB3 and B2 (side by side) can not follow the rules with 1 at B2. So B2 is 0.",
      set: [[19,1]] },
    // 6
    { hint: "The dot at the bottom right of A2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at A2. So A2 is 1.",
      set: [[3,2]] },
    // 7
    { hint: "The dot at the bottom right of A1 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at A1. So A1 is 4.",
      set: [[2,5]] },
    // 8
    { hint: "The dot at the bottom right of B2 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at the region at C1. So the region at C1 is 9.",
      set: [[4,10]] },
    // 9
    { hint: "The dot at the bottom right of C2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D2. So D2 is 0.",
      set: [[5,1]] },
    // 10
    { hint: "The dot at the bottom right of D1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at E2. So E2 is 9.",
      set: [[13,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
