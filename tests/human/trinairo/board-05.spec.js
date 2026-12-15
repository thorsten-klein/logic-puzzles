// Trinairo, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinairo', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbmFpcm8iLCJkIjp7Im0iOiIxMDAwMDAwMDAwMTAxMDAwMDEwMTAwMDAwMDAwMDAwMDAwMTAwMDAwMDAxMDAxMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAiLCJnIjoiMDAwMDAwMzAzMjAwMTAxMTAwMDAwMDMwMzAwMTExMDAyMDAzMjAwMzAwMDEwMDAwMDIzMDAyMDIxMDIwMDAwMzAzMzAwMDAwMDAxMTAyMjIwIn19',
  steps: [
    // 1
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[0,1]] },
    // 2
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[1,2]] },
    // 3
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[2,2]] },
    // 4
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[3,2]] },
    // 5
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[4,1]] },
    // 6
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[5,1]] },
    // 7
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[7,3]] },
    // 8
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[10,3]] },
    // 9
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[11,2]] },
    // 10
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[13,3]] },
    // 11
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[16,3]] },
    // 12
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[17,2]] },
    // 13
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[18,1]] },
    // 14
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[19,2]] },
    // 15
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[20,3]] },
    // 16
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[21,2]] },
    // 17
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[23,2]] },
    // 18
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[25,1]] },
    // 19
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[26,1]] },
    // 20
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[30,3]] },
    // 21
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[31,2]] },
    // 22
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[33,3]] },
    // 23
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[34,2]] },
    // 24
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[37,3]] },
    // 25
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[38,2]] },
    // 26
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[40,1]] },
    // 27
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[41,3]] },
    // 28
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[42,2]] },
    // 29
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[44,1]] },
    // 30
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[45,3]] },
    // 31
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[46,1]] },
    // 32
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[47,3]] },
    // 33
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[48,2]] },
    // 34
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[51,1]] },
    // 35
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[52,1]] },
    // 36
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[54,2]] },
    // 37
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[57,1]] },
    // 38
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[59,3]] },
    // 39
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[60,1]] },
    // 40
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[61,3]] },
    // 41
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[62,3]] },
    // 42
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[64,1]] },
    // 43
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[67,1]] },
    // 44
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[68,1]] },
    // 45
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[69,2]] },
    // 46
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[70,2]] },
    // 47
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[71,2]] },
    // 48
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[72,3]] },
    // 49
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[73,3]] },
    // 50
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[76,3]] },
    // 51
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
