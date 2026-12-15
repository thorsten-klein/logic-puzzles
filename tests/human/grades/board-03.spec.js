// Grades, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grades', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ3JhZGVzIiwiZCI6eyJuIjo2LCJjIjoiMiwxLDEsMCwyLDEsMSwyLDEsMSwxLDEiLCJzIjoiNiw3LDcsMCwxNCw1LDUsMTIsOSw3LDUsMSIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwNTAifX0',
  steps: [
    // 1
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[0,10]] },
    // 2
    { hint: "Only 5 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[1,5]] },
    // 3
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[2,10]] },
    // 4
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[3,10]] },
    // 5
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[4,10]] },
    // 6
    { hint: "Only 1 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[5,1]] },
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
    { hint: "Only 7 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[9,7]] },
    // 11
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[10,10]] },
    // 12
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[11,10]] },
    // 13
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[12,10]] },
    // 14
    { hint: "Only 7 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[13,7]] },
    // 15
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[14,10]] },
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
      set: [[20,10]] },
    // 22
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[21,10]] },
    // 23
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[22,10]] },
    // 24
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[23,10]] },
    // 25
    { hint: "Only 5 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[24,5]] },
    // 26
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[25,10]] },
    // 27
    { hint: "Only 9 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[26,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
