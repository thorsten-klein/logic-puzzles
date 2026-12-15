// Yakazu, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yakazu', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFrYXp1IiwiZCI6eyJuIjo4LCJiIjoiMTAwMDAxMDEwMDEwMDAwMDAwMDEwMTAwMTEwMDEwMDExMTAxMTAxMDAwMDAxMDAwMTEwMDEwMDAwMDEwMDAwMSIsInYiOiIwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMzAwMDAxMDAwMDIwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[1,3]] },
    // 2
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[2,4]] },
    // 3
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[3,2]] },
    // 4
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[4,1]] },
    // 5
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[6,3]] },
    // 6
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[8,2]] },
    // 7
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[11,1]] },
    // 8
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[12,3]] },
    // 9
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[13,5]] },
    // 10
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[14,4]] },
    // 11
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[15,2]] },
    // 12
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[16,1]] },
    // 13
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[17,2]] },
    // 14
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[18,3]] },
    // 15
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[20,2]] },
    // 16
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[22,2]] },
    // 17
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[23,1]] },
    // 18
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[26,1]] },
    // 19
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[27,2]] },
    // 20
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[29,2]] },
    // 21
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[30,1]] },
    // 22
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[34,5]] },
    // 23
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[37,5]] },
    // 24
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[39,3]] },
    // 25
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[41,1]] },
    // 26
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[42,4]] },
    // 27
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[43,3]] },
    // 28
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[45,1]] },
    // 29
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[47,2]] },
    // 30
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[50,2]] },
    // 31
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[53,3]] },
    // 32
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[54,2]] },
    // 33
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[55,1]] },
    // 34
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[57,1]] },
    // 35
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[59,2]] },
    // 36
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[60,3]] },
    // 37
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[61,4]] },
    // 38
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
