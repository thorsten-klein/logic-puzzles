// Numbrix, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMTEsMCwzLDAsMCwxLDAsMCwwLDAsMCwxNiJ9fQ',
  steps: [
    // 1
    { hint: "13 must be at most 2 steps from 11 at A2 and at most 3 steps from 16 at D4. Only A4 is.",
      set: [[12,13]] },
    // 2
    { hint: "12 sits between 11 and 13. Only A3 touches both.",
      set: [[8,12]] },
    // 3
    { hint: "14 must be next to 13 at A4 and at most 2 steps from 16 at D4. Only B4 is.",
      set: [[13,14]] },
    // 4
    { hint: "15 sits between 14 and 16. Only C4 touches both.",
      set: [[14,15]] },
    // 5
    { hint: "The numbers between 3 and 11 must form one path. 9 fits only in B1.",
      set: [[1,9]] },
    // 6
    { hint: "The numbers between 3 and 9 must form one path. 7 fits only in D1.",
      set: [[3,7]] },
    // 7
    { hint: "8 sits between 7 and 9. Only C1 touches both.",
      set: [[2,8]] },
    // 8
    { hint: "6 must be at most 3 steps from 3 at C2 and next to 7 at D1. Only D2 is.",
      set: [[7,6]] },
    // 9
    { hint: "5 must be at most 2 steps from 3 at C2 and next to 6 at D2. Only D3 is.",
      set: [[11,5]] },
    // 10
    { hint: "4 sits between 3 and 5. Only C3 touches both.",
      set: [[10,4]] },
    // 11
    { hint: "2 sits between 1 and 3. Only B2 touches both.",
      set: [[5,2]] },
    // 12
    { hint: "10 sits between 9 and 11. Only A1 touches both.",
      set: [[0,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
