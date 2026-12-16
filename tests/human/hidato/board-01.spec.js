// Hidato, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMTEsMCwwLDAsMCw5LDYsMCwxNSwwLDAsMSwwLDE2LDMsMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 7 can reach D1: no other number has a path through it. So D1 is 7.",
      set: [[3,7]] },
    // 2
    { hint: "8 sits between 7 and 9. Only C1 touches both.",
      set: [[2,8]] },
    // 3
    { hint: "Only 5 can reach D2: no other number has a path through it. So D2 is 5.",
      set: [[7,5]] },
    // 4
    { hint: "4 sits between 3 and 5. Only C3 touches both.",
      set: [[10,4]] },
    // 5
    { hint: "2 sits between 1 and 3. Only D4 touches both.",
      set: [[15,2]] },
    // 6
    { hint: "Only 14 can reach A4: no other number has a path through it. So A4 is 14.",
      set: [[12,14]] },
    // 7
    { hint: "12 must be next to 11 at A1 and at most 2 steps from 14 at A4. Only A2 is.",
      set: [[4,12]] },
    // 8
    { hint: "10 sits between 9 and 11. Only B1 touches both.",
      set: [[1,10]] },
    // 9
    { hint: "13 sits between 12 and 14. Only B3 touches both.",
      set: [[9,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
