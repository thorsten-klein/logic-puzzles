// Grades, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grades', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ3JhZGVzIiwiZCI6eyJuIjo4LCJjIjoiMiwyLDIsMSwyLDEsMiwyLDIsMSwxLDIsMSwzLDEsMyIsInMiOiIxMSwxNCw3LDYsNywxLDE0LDEyLDE1LDQsOSwxNCwxLDE2LDMsMTAiLCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDUwMDkwMDAwMCJ9fQ',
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
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[3,10]] },
    // 5
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[4,10]] },
    // 6
    { hint: "Only 8 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[5,8]] },
    // 7
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[6,10]] },
    // 8
    { hint: "Only 3 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[7,3]] },
    // 9
    { hint: "Only 6 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[8,6]] },
    // 10
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[9,10]] },
    // 11
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[10,10]] },
    // 12
    { hint: "Only 8 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[11,8]] },
    // 13
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[12,10]] },
    // 14
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[13,10]] },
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
    { hint: "Only 5 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[21,5]] },
    // 23
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[22,10]] },
    // 24
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[24,10]] },
    // 25
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[25,10]] },
    // 26
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[26,10]] },
    // 27
    { hint: "Only 6 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[27,6]] },
    // 28
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[28,10]] },
    // 29
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[29,10]] },
    // 30
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[30,10]] },
    // 31
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[31,10]] },
    // 32
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[32,10]] },
    // 33
    { hint: "Only 4 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[33,4]] },
    // 34
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[34,10]] },
    // 35
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[35,10]] },
    // 36
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[36,10]] },
    // 37
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[37,10]] },
    // 38
    { hint: "Only 3 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[38,3]] },
    // 39
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[39,10]] },
    // 40
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[40,10]] },
    // 41
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[41,10]] },
    // 42
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[42,10]] },
    // 43
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[43,10]] },
    // 44
    { hint: "Only 1 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[44,1]] },
    // 45
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[45,10]] },
    // 46
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[46,10]] },
    // 47
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[47,10]] },
    // 48
    { hint: "Only 9 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[48,9]] },
    // 49
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[49,10]] },
    // 50
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[50,10]] },
    // 51
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[51,10]] },
    // 52
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[52,10]] },
    // 53
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[53,10]] },
    // 54
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[54,10]] },
    // 55
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[56,10]] },
    // 56
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[57,10]] },
    // 57
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[59,10]] },
    // 58
    { hint: "This cell stays empty: a digit here breaks a count, a sum or the no-touching rule.",
      set: [[60,10]] },
    // 59
    { hint: "Only 3 fits here: the counts and sums of its row and column leave no other choice.",
      set: [[61,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
