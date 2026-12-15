// Maze, board 03 (size 15), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 3, {
  size: 15,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MTUsInciOiIyMTAzMDIyMjAxMTAwMjEwMzIxMTAyMTEyMzExMDMyMjEyMzIxMTIyMjMxMjMwMzIyMjIzMTAyMjExMDEyMjIyMDAxMjMyMTEyMzEwMTAxMzEyMjIxMTIxMDExMjMyMjMwMTAzMjExMTMyMTAyMjExMTEwMjExMDEwMzEwMTEzMTAzMjMxMTEwMjMxMTIxMTEwMjIzMzExMDIxMjMxMDMyMjIyMTExMjEzMDIxMjMwMjAxMjEyMTAxMTAzMDIzMTEyMzExMTMxMTIzMjIxMTIyMjMyMjIzMjIyMjIyMjIyMjMifX0',
  steps: [
    // 1
    { hint: "From the start there is only one way on.",
      set: [[1,1]] },
    // 2
    { hint: "From the end of your path there is only one way on.",
      set: [[16,1]] },
    // 3
    { hint: "From the end of your path there is only one way on.",
      set: [[15,1]] },
    // 4
    { hint: "From the end of your path there is only one way on.",
      set: [[30,1]] },
    // 5
    { hint: "From the end of your path there is only one way on.",
      set: [[31,1]] },
    // 6
    { hint: "From the end of your path there is only one way on.",
      set: [[32,1]] },
    // 7
    { hint: "From the end of your path there is only one way on.",
      set: [[47,1]] },
    // 8
    { hint: "From the end of your path there is only one way on.",
      set: [[48,1]] },
    // 9
    { hint: "From the end of your path there is only one way on.",
      set: [[49,1]] },
    // 10
    { hint: "From the end of your path there is only one way on.",
      set: [[50,1]] },
    // 11
    { hint: "From the end of your path there is only one way on.",
      set: [[51,1]] },
    // 12
    { hint: "From the end of your path there is only one way on.",
      set: [[36,1]] },
    // 13
    { hint: "From the end of your path there is only one way on.",
      set: [[35,1]] },
    // 14
    { hint: "From the end of your path there is only one way on.",
      set: [[20,1]] },
    // 15
    { hint: "From the end of your path there is only one way on.",
      set: [[21,1]] },
    // 16
    { hint: "From the end of your path there is only one way on.",
      set: [[22,1]] },
    // 17
    { hint: "From the end of your path there is only one way on.",
      set: [[37,1]] },
    // 18
    { hint: "From the end of your path there is only one way on.",
      set: [[52,1]] },
    // 19
    { hint: "From the end of your path there is only one way on.",
      set: [[67,1]] },
    // 20
    { hint: "From the end of your path there is only one way on.",
      set: [[68,1]] },
    // 21
    { hint: "From the end of your path there is only one way on.",
      set: [[53,1]] },
    // 22
    { hint: "From the end of your path there is only one way on.",
      set: [[54,1]] },
    // 23
    { hint: "From the end of your path there is only one way on.",
      set: [[55,1]] },
    // 24
    { hint: "From the end of your path there is only one way on.",
      set: [[56,1]] },
    // 25
    { hint: "From the end of your path there is only one way on.",
      set: [[71,1]] },
    // 26
    { hint: "From the end of your path there is only one way on.",
      set: [[86,1]] },
    // 27
    { hint: "From the end of your path there is only one way on.",
      set: [[87,1]] },
    // 28
    { hint: "From the end of your path there is only one way on.",
      set: [[102,1]] },
    // 29
    { hint: "From the end of your path there is only one way on.",
      set: [[117,1]] },
    // 30
    { hint: "From the end of your path there is only one way on.",
      set: [[132,1]] },
    // 31
    { hint: "From the end of your path there is only one way on.",
      set: [[147,1]] },
    // 32
    { hint: "From the end of your path there is only one way on.",
      set: [[146,1]] },
    // 33
    { hint: "From the end of your path there is only one way on.",
      set: [[145,1]] },
    // 34
    { hint: "From the end of your path there is only one way on.",
      set: [[144,1]] },
    // 35
    { hint: "From the end of your path there is only one way on.",
      set: [[159,1]] },
    // 36
    { hint: "From the end of your path there is only one way on.",
      set: [[160,1]] },
    // 37
    { hint: "From the end of your path there is only one way on.",
      set: [[161,1]] },
    // 38
    { hint: "From the end of your path there is only one way on.",
      set: [[162,1]] },
    // 39
    { hint: "From the end of your path there is only one way on.",
      set: [[163,1]] },
    // 40
    { hint: "From the end of your path there is only one way on.",
      set: [[178,1]] },
    // 41
    { hint: "From the end of your path there is only one way on.",
      set: [[179,1]] },
    // 42
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[194,1]] },
    // 43
    { hint: "From the end of your path there is only one way on.",
      set: [[209,1]] },
    // 44
    { hint: "From the end of your path there is only one way on.",
      set: [[208,1]] },
    // 45
    { hint: "From the end of your path there is only one way on.",
      set: [[207,1]] },
    // 46
    { hint: "From the end of your path there is only one way on.",
      set: [[206,1]] },
    // 47
    { hint: "From the end of your path there is only one way on.",
      set: [[191,1]] },
    // 48
    { hint: "From the end of your path there is only one way on.",
      set: [[176,1]] },
    // 49
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[175,1]] },
    // 50
    { hint: "From the end of your path there is only one way on.",
      set: [[174,1]] },
    // 51
    { hint: "From the end of your path there is only one way on.",
      set: [[189,1]] },
    // 52
    { hint: "From the end of your path there is only one way on.",
      set: [[188,1]] },
    // 53
    { hint: "From the end of your path there is only one way on.",
      set: [[187,1]] },
    // 54
    { hint: "From the end of your path there is only one way on.",
      set: [[202,1]] },
    // 55
    { hint: "From the end of your path there is only one way on.",
      set: [[203,1]] },
    // 56
    { hint: "From the end of your path there is only one way on.",
      set: [[204,1]] },
    // 57
    { hint: "From the end of your path there is only one way on.",
      set: [[219,1]] },
    // 58
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[220,1]] },
    // 59
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[221,1]] },
    // 60
    { hint: "From the end of your path there is only one way on.",
      set: [[222,1]] },
    // 61
    { hint: "From the end of your path there is only one way on.",
      set: [[223,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
