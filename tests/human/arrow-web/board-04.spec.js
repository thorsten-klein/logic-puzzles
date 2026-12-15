// Arrow Web, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-web', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctd2ViIiwiZCI6eyJyIjo4LCJjIjo4LCJkIjoiNDI2NDU1MzQwMTI1MjQyNTQxNDU1NTY1MDM1MjUyNDAzMjMxNDE1MDE1NDE0NzcwMDYxMjczNDcyNzEwMDIwMCJ9fQ',
  steps: [
    // 1
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[15,1]] },
    // 2
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[23,2],[31,2],[39,2],[47,2],[55,2],[63,2]] },
    // 3
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[0,1]] },
    // 4
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[1,2]] },
    // 5
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[2,1]] },
    // 6
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[3,2],[4,2],[5,2],[6,2],[7,2]] },
    // 7
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[11,2],[12,2],[13,2],[14,2]] },
    // 8
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[10,1]] },
    // 9
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[16,2],[8,2]] },
    // 10
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[30,1]] },
    // 11
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[37,2],[44,2],[51,2],[58,2]] },
    // 12
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[28,2],[29,2]] },
    // 13
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[21,1]] },
    // 14
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[45,2],[53,2],[61,2]] },
    // 15
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[20,2],[19,2],[18,2],[17,2]] },
    // 16
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[48,1]] },
    // 17
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[24,2],[32,2],[40,2],[56,2]] },
    // 18
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[25,1]] },
    // 19
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[27,2],[34,2],[41,2]] },
    // 20
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[33,1]] },
    // 21
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[26,2]] },
    // 22
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[50,1]] },
    // 23
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[22,2],[36,2],[43,2],[57,2]] },
    // 24
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[42,2]] },
    // 25
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[52,1]] },
    // 26
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[59,2]] },
    // 27
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[35,1]] },
    // 28
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[49,2]] },
    // 29
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[38,2]] },
    // 30
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[60,2]] },
    // 31
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[9,2]] },
    // 32
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[54,2]] },
    // 33
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
