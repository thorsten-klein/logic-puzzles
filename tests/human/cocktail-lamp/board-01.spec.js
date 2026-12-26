// Cocktail Lamp, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAwMDUwNTAyMDUwNTA1MDUwMjAxMDEwNDA0IiwibiI6IjAsLTEsMCwxLDIsLTEifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[11,2],[12,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[15,2],[20,2]] },
    // 3
    { hint: "This room needs 1 shaded cells.",
      set: [[10,1]] },
    // 4
    { hint: "This room needs 2 shaded cells.",
      set: [[23,1],[24,1]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[22,2]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow A3 and D5 can no longer connect. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[21,2]] },
    // 10
    { hint: "Suppose D3 is a shaded cell.\nNow D3 and B4 can no longer connect inside their room. So D3 is a white cell.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose E3 is a shaded cell.\nNow E3 and B4 can no longer connect inside their room. So E3 is a white cell.",
      set: [[14,2]] },
    // 12
    { hint: "Suppose C4 is a white cell.\nNow A3 and D5 can no longer connect. So C4 is a shaded cell.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
