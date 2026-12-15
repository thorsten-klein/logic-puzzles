// Grades, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grades', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ3JhZGVzIiwiZCI6eyJuIjo3LCJjIjoiMiwxLDEsMiwxLDAsMywxLDIsMCwzLDEsMCwzIiwicyI6IjUsOCw4LDQsNCwwLDE2LDcsNCwwLDE3LDQsMCwxMyIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAzIn19',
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
    { hint: "Only 3 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[3,3]] },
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
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[10,10]] },
    // 12
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[11,10]] },
    // 13
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[12,10]] },
    // 14
    { hint: "Only 8 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[13,8]] },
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
    { hint: "Only 8 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[17,8]] },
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
    { hint: "Only 2 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[22,2]] },
    // 24
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[23,10]] },
    // 25
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[24,10]] },
    // 26
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[25,10]] },
    // 27
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[26,10]] },
    // 28
    { hint: "Only 2 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[27,2]] },
    // 29
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[28,10]] },
    // 30
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[29,10]] },
    // 31
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[30,10]] },
    // 32
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[31,10]] },
    // 33
    { hint: "Only 4 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[32,4]] },
    // 34
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[33,10]] },
    // 35
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[34,10]] },
    // 36
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[35,10]] },
    // 37
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[36,10]] },
    // 38
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[37,10]] },
    // 39
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[38,10]] },
    // 40
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[39,10]] },
    // 41
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[40,10]] },
    // 42
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[41,10]] },
    // 43
    { hint: "Only 7 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[42,7]] },
    // 44
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[43,10]] },
    // 45
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[44,10]] },
    // 46
    { hint: "Only 6 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[45,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
