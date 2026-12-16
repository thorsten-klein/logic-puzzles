// Numbrix, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEsNCwwLDAsNywyLDAsMCwwLDAsMjUsMCwwLDAsMTMsMCwwLDE4LDAsMCwyMSwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "3 sits between 2 and 4. Only B2 touches both.",
      set: [[6,3]] },
    // 2
    { hint: "5 must be next to 4 at B1 and at most 2 steps from 7 at E1. Only C1 is.",
      set: [[2,5]] },
    // 3
    { hint: "6 sits between 5 and 7. Only D1 touches both.",
      set: [[3,6]] },
    // 4
    { hint: "8 must be next to 7 at E1 and at most 5 steps from 13 at E3. Only E2 is.",
      set: [[9,8]] },
    // 5
    { hint: "9 must be next to 8 at E2 and at most 4 steps from 13 at E3. Only D2 is.",
      set: [[8,9]] },
    // 6
    { hint: "The numbers between 21 and 25 must form one path. 23 fits only in B4.",
      set: [[16,23]] },
    // 7
    { hint: "19 must be next to 18 at C4 and at most 2 steps from 21 at A5. Only C5 is.",
      set: [[22,19]] },
    // 8
    { hint: "20 sits between 19 and 21. Only B5 touches both.",
      set: [[21,20]] },
    // 9
    { hint: "22 sits between 21 and 23. Only A4 touches both.",
      set: [[15,22]] },
    // 10
    { hint: "24 sits between 23 and 25. Only B3 touches both.",
      set: [[11,24]] },
    // 11
    { hint: "Only 16 can reach D5: no other number has a path through it. So D5 is 16.",
      set: [[23,16]] },
    // 12
    { hint: "17 sits between 16 and 18. Only D4 touches both.",
      set: [[18,17]] },
    // 13
    { hint: "15 must be at most 2 steps from 13 at E3 and next to 16 at D5. Only E5 is.",
      set: [[24,15]] },
    // 14
    { hint: "14 sits between 13 and 15. Only E4 touches both.",
      set: [[19,14]] },
    // 15
    { hint: "12 must be at most 3 steps from 9 at D2 and next to 13 at E3. Only D3 is.",
      set: [[13,12]] },
    // 16
    { hint: "10 must be next to 9 at D2 and at most 2 steps from 12 at D3. Only C2 is.",
      set: [[7,10]] },
    // 17
    { hint: "11 sits between 10 and 12. Only C3 touches both.",
      set: [[12,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
