// Grades, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grades', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ3JhZGVzIiwiZCI6eyJuIjo0LCJjIjoiMSwxLDAsMiwxLDEsMCwyIiwicyI6IjEsMSwwLDYsMSwzLDAsNCIsImciOiIwMDAwMTAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[0,10]] },
    // 2
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[1,10]] },
    // 3
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[2,10]] },
    // 4
    { hint: "Only 1 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[3,1]] },
    // 5
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[5,10]] },
    // 6
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[6,10]] },
    // 7
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[7,10]] },
    // 8
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[8,10]] },
    // 9
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[9,10]] },
    // 10
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[10,10]] },
    // 11
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[11,10]] },
    // 12
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[12,10]] },
    // 13
    { hint: "Only 3 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[13,3]] },
    // 14
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[14,10]] },
    // 15
    { hint: "Only 3 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
