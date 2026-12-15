// Yakazu, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yakazu', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFrYXp1IiwiZCI6eyJuIjo5LCJiIjoiMDAwMDAwMDAwMDAwMTEwMDAwMTAwMTAwMDAwMDAwMDAwMTEwMDAwMTAxMDAwMTAxMDAwMDAwMDExMDAwMTAwMDExMTAwMTEwMTEwMDAwMDAwIiwidiI6IjAwMDkwMDAwMDAwMDAwMDAwMDAwMjAwMzEwMDAwMDAwMDAwMDAwMzAwMDIwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAyMDAwODAwNDU3MDA2MCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[0,1]] },
    // 2
    { hint: "Only 6 fits here: each stretch holds exactly 1 to its length.",
      set: [[1,6]] },
    // 3
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[2,5]] },
    // 4
    { hint: "Only 8 fits here: each stretch holds exactly 1 to its length.",
      set: [[4,8]] },
    // 5
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[5,4]] },
    // 6
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[6,2]] },
    // 7
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[7,3]] },
    // 8
    { hint: "Only 7 fits here: each stretch holds exactly 1 to its length.",
      set: [[8,7]] },
    // 9
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[9,2]] },
    // 10
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[10,3]] },
    // 11
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[11,1]] },
    // 12
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[14,2]] },
    // 13
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[15,3]] },
    // 14
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[16,1]] },
    // 15
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[17,4]] },
    // 16
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[19,1]] },
    // 17
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[22,4]] },
    // 18
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[25,2]] },
    // 19
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[26,5]] },
    // 20
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[27,2]] },
    // 21
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[28,5]] },
    // 22
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[29,4]] },
    // 23
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[30,3]] },
    // 24
    { hint: "Only 6 fits here: each stretch holds exactly 1 to its length.",
      set: [[31,6]] },
    // 25
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[32,1]] },
    // 26
    { hint: "Only 9 fits here: each stretch holds exactly 1 to its length.",
      set: [[35,9]] },
    // 27
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[36,1]] },
    // 28
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[37,2]] },
    // 29
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[40,1]] },
    // 30
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[43,1]] },
    // 31
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[44,3]] },
    // 32
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[46,4]] },
    // 33
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[48,2]] },
    // 34
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[49,5]] },
    // 35
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[50,4]] },
    // 36
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[51,1]] },
    // 37
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[52,3]] },
    // 38
    { hint: "Only 6 fits here: each stretch holds exactly 1 to its length.",
      set: [[53,6]] },
    // 39
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[57,1]] },
    // 40
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[58,3]] },
    // 41
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[59,2]] },
    // 42
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[61,2]] },
    // 43
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[62,1]] },
    // 44
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[63,2]] },
    // 45
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[68,1]] },
    // 46
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[77,3]] },
    // 47
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[78,1]] },
    // 48
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[80,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
