// Arrow Web, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-web', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctd2ViIiwiZCI6eyJyIjo1LCJjIjo1LCJkIjoiMzQzNjQ0MTAwNDQxMzU1MjI2MDAwNzA2NiJ9fQ',
  steps: [
    // 1
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[2,1]] },
    // 2
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[1,2],[0,2]] },
    // 3
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[3,1]] },
    // 4
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[7,2]] },
    // 5
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[13,2],[8,2]] },
    // 6
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[14,1]] },
    // 7
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[9,2],[19,2],[24,2]] },
    // 8
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[18,1]] },
    // 9
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[6,2],[12,2]] },
    // 10
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[22,2]] },
    // 11
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[16,2],[17,2]] },
    // 12
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[21,1]] },
    // 13
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[11,2]] },
    // 14
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
