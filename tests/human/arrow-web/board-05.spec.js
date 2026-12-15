// Arrow Web, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-web', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctd2ViIiwiZCI6eyJyIjo5LCJjIjo5LCJkIjoiNDYyMjUyNDU0NDcwNDQyMjQ0MjQ1MjczNzY1NDMwNDIyNzA0MTI3NDcxNjY1MDAxNDM0NTc0MDA2MTYyNTA0MTExMzQ2Nzc2MTExMDcxNjE3In19',
  steps: [
    // 1
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[0,1]] },
    // 2
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[2,1]] },
    // 3
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[12,2]] },
    // 4
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[20,2],[11,2]] },
    // 5
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[30,2],[10,2]] },
    // 6
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[36,2],[27,2],[18,2],[9,2]] },
    // 7
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[28,1]] },
    // 8
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[37,2],[46,2],[55,2],[64,2],[73,2]] },
    // 9
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[4,2]] },
    // 10
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[14,1]] },
    // 11
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[19,2],[1,2]] },
    // 12
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[42,2],[32,2],[22,2]] },
    // 13
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[45,2]] },
    // 14
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[54,1]] },
    // 15
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[63,2],[72,2]] },
    // 16
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[57,2],[56,2]] },
    // 17
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[76,1]] },
    // 18
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[31,2],[40,2],[49,2],[58,2],[67,2]] },
    // 19
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[52,2],[60,2],[68,2]] },
    // 20
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[50,2]] },
    // 21
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[66,1]] },
    // 22
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[21,2],[39,2],[48,2],[75,2]] },
    // 23
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[34,2],[74,2]] },
    // 24
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[59,1]] },
    // 25
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[69,2],[79,2]] },
    // 26
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[77,2]] },
    // 27
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[65,2]] },
    // 28
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[29,2]] },
    // 29
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[70,2]] },
    // 30
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[26,2]] },
    // 31
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[3,2]] },
    // 32
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[71,1]] },
    // 33
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[17,2],[35,2],[44,2],[53,2],[62,2],[80,2]] },
    // 34
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[16,1]] },
    // 35
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[15,2]] },
    // 36
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[33,1]] },
    // 37
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[24,2],[51,2],[78,2]] },
    // 38
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[43,2]] },
    // 39
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[23,1]] },
    // 40
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[47,2]] },
    // 41
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[25,2]] },
    // 42
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[61,1]] },
    // 43
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[38,1]] },
    // 44
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[13,2]] },
    // 45
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[7,2]] },
    // 46
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[41,2]] },
    // 47
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[8,2]] },
    // 48
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
