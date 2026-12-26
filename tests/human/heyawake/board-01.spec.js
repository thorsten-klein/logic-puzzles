// Heyawake, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAwMDAwMDAxMDIwMzA0MDQwMTAyMDMwNTA2MDEwMjA3MDUwNjA4MDIwNzA5MGEwOCIsIm4iOiIxLC0xLDEsLTEsLTEsLTEsLTEsLTEsMCwxLC0xIn19',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[19,2],[24,2]] },
    // 2
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[22,1]] },
    // 3
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[21,2]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[23,2]] },
    // 6
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[18,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 8
    { hint: "Suppose E3 is a shaded cell.\nNow A1 and E4 can no longer connect. So E3 is a white cell.",
      set: [[14,2]] },
    // 9
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[12,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[7,2]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[11,2]] },
    // 12
    { hint: "Suppose B4 is a shaded cell.\nNow A1 and C4 can no longer connect. So B4 is a white cell.",
      set: [[16,2]] },
    // 13
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[15,1]] },
    // 14
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[5,2],[10,2],[20,2]] },
    // 15
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[6,1]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 17
    { hint: "Suppose A1 is a shaded cell.\nNow B1 and A2 can no longer connect. So A1 is a white cell.",
      set: [[0,2]] },
    // 18
    { hint: "Suppose C1 is a shaded cell.\nNow A1 and D1 can no longer connect. So C1 is a white cell.",
      set: [[2,2]] },
    // 19
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
