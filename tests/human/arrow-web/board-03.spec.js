// Arrow Web, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-web', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctd2ViIiwiZCI6eyJyIjo3LCJjIjo3LCJkIjoiMjM0NDU1NTA3NTY3NTQwNTA3NjE2MjYyMjI3MDM3NTExNzUxMjIxNjA0MjAyNzEyMCJ9fQ',
  steps: [
    // 1
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[0,1]] },
    // 2
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[3,1]] },
    // 3
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[1,2],[2,2],[4,2],[5,2],[6,2]] },
    // 4
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[7,2]] },
    // 5
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[21,1]] },
    // 6
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[15,2]] },
    // 7
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[9,1]] },
    // 8
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[17,2],[25,2],[33,2],[41,2]] },
    // 9
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[16,2],[23,2],[30,2],[37,2],[44,2]] },
    // 10
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[8,2]] },
    // 11
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[14,1]] },
    // 12
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[13,1]] },
    // 13
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[19,2],[18,2]] },
    // 14
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[10,1]] },
    // 15
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[24,2],[31,2],[38,2],[45,2]] },
    // 16
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[22,2],[28,2]] },
    // 17
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[20,2]] },
    // 18
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[36,1]] },
    // 19
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[12,2],[42,2]] },
    // 20
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[26,1]] },
    // 21
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[27,2]] },
    // 22
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[32,2]] },
    // 23
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[35,2]] },
    // 24
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[48,1]] },
    // 25
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[34,2]] },
    // 26
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[43,2],[46,2],[47,2]] },
    // 27
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[40,1]] },
    // 28
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[39,2]] },
    // 29
    { hint: "This arrow already points at a shaded arrow. The rest of its line stays white.",
      set: [[29,2]] },
    // 30
    { hint: "This arrow must point at one shaded arrow, and only this one is left on its line.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
