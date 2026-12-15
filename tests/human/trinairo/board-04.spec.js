// Trinairo, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinairo', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbmFpcm8iLCJkIjp7Im0iOiIxMDAwMDAwMDAwMDAwMDAwMTAwMTAwMTAwMDAwMTAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAiLCJnIjoiMTAwMDAwMDIyMDAwMDIyMDAyMzAwMDMyMjAwMDAzMTAwMzAwMTMxMDAxMzIyMTAxMDAwMDIxMzAwMDMwMDAwMDEwMDAwMzAzMDEyMjAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[1,3]] },
    // 2
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[2,3]] },
    // 3
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[3,3]] },
    // 4
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[4,1]] },
    // 5
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[5,1]] },
    // 6
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[6,2]] },
    // 7
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[9,3]] },
    // 8
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[10,3]] },
    // 9
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[11,1]] },
    // 10
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[12,1]] },
    // 11
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[15,1]] },
    // 12
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[16,3]] },
    // 13
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[19,2]] },
    // 14
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[20,3]] },
    // 15
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[21,1]] },
    // 16
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[25,1]] },
    // 17
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[26,1]] },
    // 18
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[27,2]] },
    // 19
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[28,1]] },
    // 20
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[31,2]] },
    // 21
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[32,2]] },
    // 22
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[34,3]] },
    // 23
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[35,1]] },
    // 24
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[39,3]] },
    // 25
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[40,2]] },
    // 26
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[46,2]] },
    // 27
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[48,3]] },
    // 28
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[49,3]] },
    // 29
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[50,3]] },
    // 30
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[51,2]] },
    // 31
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[55,2]] },
    // 32
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[56,2]] },
    // 33
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[57,2]] },
    // 34
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[59,1]] },
    // 35
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[60,1]] },
    // 36
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[61,1]] },
    // 37
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[62,3]] },
    // 38
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[63,2]] },
    // 39
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[65,2]] },
    // 40
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[66,2]] },
    // 41
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[67,1]] },
    // 42
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[68,3]] },
    // 43
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[70,1]] },
    // 44
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[72,2]] },
    // 45
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[76,1]] },
    // 46
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[77,3]] },
    // 47
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[78,1]] },
    // 48
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[79,3]] },
    // 49
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[80,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
