// Hidato, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiNywwLDAsMCwyNSwwLDgsMCwxMSwwLDQsMCwxMywwLDIzLDAsMCwxNSwyMCwyMiwwLDEsMCwxOCwwIn19',
  steps: [
    // 1
    { hint: "24 sits between 23 and 25. Only E2 touches both.",
      set: [[9,24]] },
    // 2
    { hint: "The numbers between 15 and 18 must form one path. 16 fits only in B4.",
      set: [[16,16]] },
    // 3
    { hint: "17 sits between 16 and 18. Only C5 touches both.",
      set: [[22,17]] },
    // 4
    { hint: "19 sits between 18 and 20. Only E5 touches both.",
      set: [[24,19]] },
    // 5
    { hint: "21 sits between 20 and 22. Only D3 touches both.",
      set: [[13,21]] },
    // 6
    { hint: "12 sits between 11 and 13. Only C2 touches both.",
      set: [[7,12]] },
    // 7
    { hint: "14 sits between 13 and 15. Only B3 touches both.",
      set: [[11,14]] },
    // 8
    { hint: "3 must be at most 2 steps from 1 at B5 and next to 4 at A3. Only A4 is.",
      set: [[15,3]] },
    // 9
    { hint: "2 sits between 1 and 3. Only A5 touches both.",
      set: [[20,2]] },
    // 10
    { hint: "5 must be next to 4 at A3 and at most 2 steps from 7 at A1. Only A2 is.",
      set: [[5,5]] },
    // 11
    { hint: "6 sits between 5 and 7. Only B1 touches both.",
      set: [[1,6]] },
    // 12
    { hint: "9 must be next to 8 at B2 and at most 2 steps from 11 at D2. Only C1 is.",
      set: [[2,9]] },
    // 13
    { hint: "10 sits between 9 and 11. Only D1 touches both.",
      set: [[3,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
