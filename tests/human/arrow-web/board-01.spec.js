// Arrow Web, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-web', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctd2ViIiwiZCI6eyJyIjo0LCJjIjo0LCJkIjoiMjY1NDIzNjUzNDM0MDAwNiJ9fQ',
  steps: [
    // 1
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[0,1]] },
    // 2
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[13,1]] },
    // 3
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[10,2]] },
    // 4
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[15,1]] },
    // 5
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[7,2],[11,2]] },
    // 6
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[8,2],[4,2]] },
    // 7
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[5,1]] },
    // 8
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[6,2]] },
    // 9
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[9,2],[1,2]] },
    // 10
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
