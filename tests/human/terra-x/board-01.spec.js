// Terra X, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NCwiciI6IjBhMDYwMjAzMDcwNjA1MGMwZTAxMGIwOTA0MDAwODBkIiwiZyI6Ii4uLjQwLjkuLi40Li4xLiJ9fQ',
  steps: [
    // 1
    { hint: "The dot at the bottom right of A2 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at A2. A2 is 0 or 1.\nThe dot at the bottom right of A2 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at A3. A3 is 0 or 1.\nA4 and A3 (side by side) can not follow the rules with 0 at A3. So A3 is 1.",
      set: [[14,2]] },
    // 2
    { hint: "The dot at the bottom right of A2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at A2. So A2 is 0.\nThe dot at the bottom right of A2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at B3. So B3 is 0.",
      set: [[1,1]] },
    // 3
    { hint: "The dot at the bottom right of A3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at B4. So B4 is 9.",
      set: [[0,10]] },
    // 4
    { hint: "The dot at the bottom right of A2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at A2. So A2 is 0.",
      set: [[7,1]] },
    // 5
    { hint: "The dot at the bottom right of B2 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at C2. C2 is 0 or 1.\nThe dot at the bottom right of B2 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at C3. C3 is 0 or 1.\nB3 and C3 (side by side) can not follow the rules with 0 at C3. So C3 is 1.",
      set: [[11,2]] },
    // 6
    { hint: "The dot at the bottom right of B2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at C2. So C2 is 0.",
      set: [[5,1]] },
    // 7
    { hint: "The dot at the bottom right of B3 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at C4. So C4 is 0.",
      set: [[8,1]] },
    // 8
    { hint: "The dot at the bottom right of C3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at D3. So D3 is 8.",
      set: [[9,9]] },
    // 9
    { hint: "The dot at the bottom right of C2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D2. So D2 is 1.",
      set: [[12,2]] },
    // 10
    { hint: "The dot at the bottom right of C1 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at C1. So C1 is 5.",
      set: [[2,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
