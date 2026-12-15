// Maze, board 04 (size 20), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 4, {
  size: 20,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MjAsInciOiIyMjIxMjAyMDIxMDIyMjIyMTAwMTAyMTIxMjMxMjMyMjIxMDIzMTEzMDExMDMwMTEwMDIxMTEyMjIzMjExMTMyMjMxMDMxMTExMDIyMjMwMTMxMDIyMjMyMzEwMjMxMDIyMTEzMDExMDIyMjIyMzIzMDMyMjExMjExMzEwMTAyMjIyMTAzMDEwMzIyMTEwMzExMjEwMjMxMjIzMTEwMDMxMDMxMTIyMjMwMjIyMzAzMTEyMjMxMjIxMDIxMDEwMjIyMzExMjIyMTIyMTMxMjIzMzIxMDIyMTEwMjExMDEyMTEwMjIyMjMzMDExMTIxMTMxMjIzMDMwMjIyMjAzMTEyMjMyMTEwMDEyMTIzMDIyMzExMDIyMDMxMTMxMjExMDIzMDIwMTEzMDIxMDMyMTIxMTIzMDIyMTEzMjIzMTEyMTEyMjMyMTIzMDEzMjIyMjIyMjMxMDIzMDEyMjIzMjIyMjIyMTAxMDEwMjExMjEwMTAyMjIyMDMxMTExMTIzMjIzMjMyMjIyMjMyMjIzMjMzIn19',
  steps: [
    // 1
    { hint: "From the start there is only one way on.",
      set: [[1,1]] },
    // 2
    { hint: "From the end of your path there is only one way on.",
      set: [[2,1]] },
    // 3
    { hint: "From the end of your path there is only one way on.",
      set: [[3,1]] },
    // 4
    { hint: "From the end of your path there is only one way on.",
      set: [[23,1]] },
    // 5
    { hint: "From the end of your path there is only one way on.",
      set: [[24,1]] },
    // 6
    { hint: "From the end of your path there is only one way on.",
      set: [[44,1]] },
    // 7
    { hint: "From the end of your path there is only one way on.",
      set: [[43,1]] },
    // 8
    { hint: "From the end of your path there is only one way on.",
      set: [[63,1]] },
    // 9
    { hint: "From the end of your path there is only one way on.",
      set: [[64,1]] },
    // 10
    { hint: "From the end of your path there is only one way on.",
      set: [[65,1]] },
    // 11
    { hint: "From the end of your path there is only one way on.",
      set: [[45,1]] },
    // 12
    { hint: "From the end of your path there is only one way on.",
      set: [[46,1]] },
    // 13
    { hint: "From the end of your path there is only one way on.",
      set: [[66,1]] },
    // 14
    { hint: "From the end of your path there is only one way on.",
      set: [[86,1]] },
    // 15
    { hint: "From the end of your path there is only one way on.",
      set: [[85,1]] },
    // 16
    { hint: "From the end of your path there is only one way on.",
      set: [[84,1]] },
    // 17
    { hint: "From the end of your path there is only one way on.",
      set: [[83,1]] },
    // 18
    { hint: "From the end of your path there is only one way on.",
      set: [[82,1]] },
    // 19
    { hint: "From the end of your path there is only one way on.",
      set: [[102,1]] },
    // 20
    { hint: "From the end of your path there is only one way on.",
      set: [[122,1]] },
    // 21
    { hint: "From the end of your path there is only one way on.",
      set: [[142,1]] },
    // 22
    { hint: "From the end of your path there is only one way on.",
      set: [[141,1]] },
    // 23
    { hint: "From the end of your path there is only one way on.",
      set: [[161,1]] },
    // 24
    { hint: "From the end of your path there is only one way on.",
      set: [[160,1]] },
    // 25
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[180,1]] },
    // 26
    { hint: "From the end of your path there is only one way on.",
      set: [[200,1]] },
    // 27
    { hint: "From the end of your path there is only one way on.",
      set: [[201,1]] },
    // 28
    { hint: "From the end of your path there is only one way on.",
      set: [[202,1]] },
    // 29
    { hint: "From the end of your path there is only one way on.",
      set: [[222,1]] },
    // 30
    { hint: "From the end of your path there is only one way on.",
      set: [[223,1]] },
    // 31
    { hint: "From the end of your path there is only one way on.",
      set: [[243,1]] },
    // 32
    { hint: "From the end of your path there is only one way on.",
      set: [[242,1]] },
    // 33
    { hint: "From the end of your path there is only one way on.",
      set: [[241,1]] },
    // 34
    { hint: "From the end of your path there is only one way on.",
      set: [[221,1]] },
    // 35
    { hint: "From the end of your path there is only one way on.",
      set: [[220,1]] },
    // 36
    { hint: "From the end of your path there is only one way on.",
      set: [[240,1]] },
    // 37
    { hint: "From the end of your path there is only one way on.",
      set: [[260,1]] },
    // 38
    { hint: "From the end of your path there is only one way on.",
      set: [[280,1]] },
    // 39
    { hint: "From the end of your path there is only one way on.",
      set: [[300,1]] },
    // 40
    { hint: "From the end of your path there is only one way on.",
      set: [[301,1]] },
    // 41
    { hint: "From the end of your path there is only one way on.",
      set: [[321,1]] },
    // 42
    { hint: "From the end of your path there is only one way on.",
      set: [[322,1]] },
    // 43
    { hint: "From the end of your path there is only one way on.",
      set: [[323,1]] },
    // 44
    { hint: "From the end of your path there is only one way on.",
      set: [[303,1]] },
    // 45
    { hint: "From the end of your path there is only one way on.",
      set: [[302,1]] },
    // 46
    { hint: "From the end of your path there is only one way on.",
      set: [[282,1]] },
    // 47
    { hint: "From the end of your path there is only one way on.",
      set: [[262,1]] },
    // 48
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[263,1]] },
    // 49
    { hint: "From the end of your path there is only one way on.",
      set: [[283,1]] },
    // 50
    { hint: "From the end of your path there is only one way on.",
      set: [[284,1]] },
    // 51
    { hint: "From the end of your path there is only one way on.",
      set: [[304,1]] },
    // 52
    { hint: "From the end of your path there is only one way on.",
      set: [[324,1]] },
    // 53
    { hint: "From the end of your path there is only one way on.",
      set: [[325,1]] },
    // 54
    { hint: "From the end of your path there is only one way on.",
      set: [[345,1]] },
    // 55
    { hint: "From the end of your path there is only one way on.",
      set: [[346,1]] },
    // 56
    { hint: "From the end of your path there is only one way on.",
      set: [[347,1]] },
    // 57
    { hint: "From the end of your path there is only one way on.",
      set: [[348,1]] },
    // 58
    { hint: "From the end of your path there is only one way on.",
      set: [[328,1]] },
    // 59
    { hint: "From the end of your path there is only one way on.",
      set: [[329,1]] },
    // 60
    { hint: "From the end of your path there is only one way on.",
      set: [[349,1]] },
    // 61
    { hint: "From the end of your path there is only one way on.",
      set: [[350,1]] },
    // 62
    { hint: "From the end of your path there is only one way on.",
      set: [[351,1]] },
    // 63
    { hint: "From the end of your path there is only one way on.",
      set: [[352,1]] },
    // 64
    { hint: "From the end of your path there is only one way on.",
      set: [[353,1]] },
    // 65
    { hint: "From the end of your path there is only one way on.",
      set: [[354,1]] },
    // 66
    { hint: "From the end of your path there is only one way on.",
      set: [[355,1]] },
    // 67
    { hint: "From the end of your path there is only one way on.",
      set: [[375,1]] },
    // 68
    { hint: "From the end of your path there is only one way on.",
      set: [[395,1]] },
    // 69
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[396,1]] },
    // 70
    { hint: "From the end of your path there is only one way on.",
      set: [[376,1]] },
    // 71
    { hint: "From the end of your path there is only one way on.",
      set: [[356,1]] },
    // 72
    { hint: "From the end of your path there is only one way on.",
      set: [[357,1]] },
    // 73
    { hint: "From the end of your path there is only one way on.",
      set: [[377,1]] },
    // 74
    { hint: "From the end of your path there is only one way on.",
      set: [[397,1]] },
    // 75
    { hint: "From the end of your path there is only one way on.",
      set: [[398,1]] },
    // 76
    { hint: "From the end of your path there is only one way on.",
      set: [[378,1]] },
    // 77
    { hint: "From the end of your path there is only one way on.",
      set: [[358,1]] },
    // 78
    { hint: "From the end of your path there is only one way on.",
      set: [[359,1]] },
    // 79
    { hint: "From the end of your path the way splits. The other branch ends in dead ends, so the path goes this way.",
      set: [[379,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
