// Grades, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grades', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ3JhZGVzIiwiZCI6eyJuIjo1LCJjIjoiMiwwLDMsMCwyLDIsMSwxLDIsMSIsInMiOiI3LDAsMTAsMCwxMSwxMSwyLDEsMTMsMSIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[0,10]] },
    // 2
    { hint: "Only 2 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[1,2]] },
    // 3
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[2,10]] },
    // 4
    { hint: "Only 5 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[3,5]] },
    // 5
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[4,10]] },
    // 6
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[5,10]] },
    // 7
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[6,10]] },
    // 8
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[7,10]] },
    // 9
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[8,10]] },
    // 10
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[9,10]] },
    // 11
    { hint: "Only 8 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[10,8]] },
    // 12
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[11,10]] },
    // 13
    { hint: "Only 1 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[12,1]] },
    // 14
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[13,10]] },
    // 15
    { hint: "Only 1 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[14,1]] },
    // 16
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[15,10]] },
    // 17
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[16,10]] },
    // 18
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[17,10]] },
    // 19
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[18,10]] },
    // 20
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[19,10]] },
    // 21
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[21,10]] },
    // 22
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[22,10]] },
    // 23
    { hint: "Only 8 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[23,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
