// Heyablock, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMTAxMDEwMjAyMDAwMTAxMDEwMjAyMDMwMTAxMDEwMjAyMDMwNDA1MDUwMjAyMDMwNDA1MDUwNjA2MDMwNDA3MDcwNzA4IiwibiI6IjIsMywtMSwyLC0xLC0xLC0xLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[0,1],[6,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[35,1]] },
    // 3
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[1,2]] },
    // 4
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[7,2]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[12,2]] },
    // 6
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[29,2]] },
    // 7
    { hint: "Every room has at least one shaded cell.",
      set: [[28,1]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[22,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[27,2]] },
    // 10
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[34,2]] },
    // 11
    { hint: "Suppose F4 is a shaded cell.\nNow B1 and F5 can no longer connect. So F4 is a white cell.",
      set: [[23,2]] },
    // 12
    { hint: "Suppose D6 is a shaded cell.\nNow B1 and E6 can no longer connect. So D6 is a white cell.",
      set: [[33,2]] },
    // 13
    { hint: "Every room has at least one shaded cell.",
      set: [[32,1]] },
    // 14
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[26,2]] },
    // 15
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[31,2]] },
    // 16
    { hint: "Suppose A5 is a white cell.\nThen A4 and A6 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nNow the shaded cells at A4 and A6 can no longer connect inside their room. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 17
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[25,2]] },
    // 18
    { hint: "Every room has at least one shaded cell.",
      set: [[19,1]] },
    // 19
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 20
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[18,2]] },
    // 21
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[30,1]] },
    // 22
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[20,2]] },
    // 23
    { hint: "Every room has at least one shaded cell.",
      set: [[21,1]] },
    // 24
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[15,2]] },
    // 25
    { hint: "Suppose C3 is a shaded cell.\nNow B1 and C4 can no longer connect. So C3 is a white cell.",
      set: [[14,2]] },
    // 26
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[16,1]] },
    // 27
    { hint: "Suppose F2 is a shaded cell.\nNow B1 and F3 can no longer connect. So F2 is a white cell.",
      set: [[11,2]] },
    // 28
    { hint: "Suppose F3 is a shaded cell.\nNow B1 and E4 can no longer connect. So F3 is a white cell.",
      set: [[17,2]] },
    // 29
    { hint: "Suppose C1 is a white cell.\nThen D1, C2 and D2 are shaded cells, since this room needs 3 shaded cells, and only these cells are left.\nNow B1 and E1 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 30
    { hint: "Suppose D2 is a shaded cell.\nNow B1 and D1 can no longer connect. So D2 is a white cell.",
      set: [[9,2]] },
    // 31
    { hint: "This room needs 3 shaded cells, and only these cells are left.",
      set: [[3,1],[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
