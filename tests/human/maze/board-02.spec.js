// Maze, board 02 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 2, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MTAsInciOiIxMDEyMjAxMDAzMTEyMjExMjMyMTIzMDIzMTIxMDEwMTEwMjMwMzExMTMxMjIyMTAzMzAyMzAxMTEyMjEyMjIzMTIyMTAzMDIyMzIyMTMyMTEwMTAwMzIyMTEyMzIzMjIyMjIzIn19',
  steps: [
    // 1
    { hint: "From the start there is only one way on.",
      set: [[10,1]] },
    // 2
    { hint: "From the end of your path there is only one way on.",
      set: [[20,1]] },
    // 3
    { hint: "From the end of your path there is only one way on.",
      set: [[21,1]] },
    // 4
    { hint: "From the end of your path there is only one way on.",
      set: [[11,1]] },
    // 5
    { hint: "From the end of your path there is only one way on.",
      set: [[1,1]] },
    // 6
    { hint: "From the end of your path there is only one way on.",
      set: [[2,1]] },
    // 7
    { hint: "From the end of your path there is only one way on.",
      set: [[12,1]] },
    // 8
    { hint: "From the end of your path there is only one way on.",
      set: [[13,1]] },
    // 9
    { hint: "From the end of your path there is only one way on.",
      set: [[14,1]] },
    // 10
    { hint: "From the end of your path there is only one way on.",
      set: [[24,1]] },
    // 11
    { hint: "From the end of your path there is only one way on.",
      set: [[23,1]] },
    // 12
    { hint: "From the end of your path there is only one way on.",
      set: [[22,1]] },
    // 13
    { hint: "From the end of your path there is only one way on.",
      set: [[32,1]] },
    // 14
    { hint: "From the end of your path there is only one way on.",
      set: [[42,1]] },
    // 15
    { hint: "From the end of your path there is only one way on.",
      set: [[52,1]] },
    // 16
    { hint: "From the end of your path there is only one way on.",
      set: [[51,1]] },
    // 17
    { hint: "From the end of your path there is only one way on.",
      set: [[50,1]] },
    // 18
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[60,1]] },
    // 19
    { hint: "From the end of your path there is only one way on.",
      set: [[61,1]] },
    // 20
    { hint: "From the end of your path there is only one way on.",
      set: [[62,1]] },
    // 21
    { hint: "From the end of your path there is only one way on.",
      set: [[63,1]] },
    // 22
    { hint: "From the end of your path there is only one way on.",
      set: [[53,1]] },
    // 23
    { hint: "From the end of your path there is only one way on.",
      set: [[54,1]] },
    // 24
    { hint: "From the end of your path there is only one way on.",
      set: [[64,1]] },
    // 25
    { hint: "From the end of your path there is only one way on.",
      set: [[74,1]] },
    // 26
    { hint: "From the end of your path there is only one way on.",
      set: [[75,1]] },
    // 27
    { hint: "From the end of your path there is only one way on.",
      set: [[76,1]] },
    // 28
    { hint: "From the end of your path there is only one way on.",
      set: [[86,1]] },
    // 29
    { hint: "From the end of your path there is only one way on.",
      set: [[87,1]] },
    // 30
    { hint: "From the end of your path there is only one way on.",
      set: [[88,1]] },
    // 31
    { hint: "From the end of your path there is only one way on.",
      set: [[98,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
