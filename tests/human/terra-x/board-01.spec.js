// Terra X, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('terra-x', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGVycmEteCIsImQiOnsibiI6NCwiciI6IjA5MDgwMjA1MDEwMTAyMDMwMDBhMDQwMzAwMGIwNzA2IiwiZyI6IjIuNjMxNS4yOTMuLiJ9fQ',
  steps: [
    // 1
    { hint: "The dot at the bottom right of C3 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at D4. So D4 is 4.",
      set: [[6,5]] },
    // 2
    { hint: "The dot at the bottom right of B2 can not follow the rules with 1 at the region at A2. So the region at A2 is 0.",
      set: [[1,1]] },
    // 3
    { hint: "The dot at the bottom right of B2 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at B3. So B3 is 3.",
      set: [[10,4]] },
    // 4
    { hint: "The dot at the bottom right of B3 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at B4. So B4 is 4.",
      set: [[11,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
