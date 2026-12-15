// Trinairo, board 01 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinairo', 1, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbmFpcm8iLCJkIjp7Im0iOiIxMDEwMDAwMTEwMDAwMDAwMDAwMDAxMDAwMDAxMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAiLCJnIjoiMDAwMDAxMDAwMjMwMDMwMDEwMjAzMDAwMDAwMDAxMDMwMDAyMjAwMDAwMDAzMDExMDMzMDAwMDEwMDAxMzAwMzMwMDIwMzEwMDAwMTIyMDEyIn19',
  steps: [
    // 1
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[0,1]] },
    // 2
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[1,3]] },
    // 3
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[2,2]] },
    // 4
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[3,3]] },
    // 5
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[4,1]] },
    // 6
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[6,2]] },
    // 7
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[7,3]] },
    // 8
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[8,2]] },
    // 9
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[11,1]] },
    // 10
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[12,3]] },
    // 11
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[14,2]] },
    // 12
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[15,2]] },
    // 13
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[17,1]] },
    // 14
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[19,2]] },
    // 15
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[21,1]] },
    // 16
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[22,2]] },
    // 17
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[23,3]] },
    // 18
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[24,1]] },
    // 19
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[25,3]] },
    // 20
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[26,1]] },
    // 21
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[27,1]] },
    // 22
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[28,2]] },
    // 23
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[30,2]] },
    // 24
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[32,3]] },
    // 25
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[33,1]] },
    // 26
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[34,3]] },
    // 27
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[37,2]] },
    // 28
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[38,3]] },
    // 29
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[39,3]] },
    // 30
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[40,1]] },
    // 31
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[41,1]] },
    // 32
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[42,1]] },
    // 33
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[43,2]] },
    // 34
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[45,1]] },
    // 35
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[48,2]] },
    // 36
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[51,2]] },
    // 37
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[52,2]] },
    // 38
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[53,3]] },
    // 39
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[54,3]] },
    // 40
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[56,2]] },
    // 41
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[57,2]] },
    // 42
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[58,1]] },
    // 43
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[61,2]] },
    // 44
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[62,3]] },
    // 45
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[65,2]] },
    // 46
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[66,1]] },
    // 47
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[68,2]] },
    // 48
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[71,1]] },
    // 49
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[72,3]] },
    // 50
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[73,1]] },
    // 51
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[74,3]] },
    // 52
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[78,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
