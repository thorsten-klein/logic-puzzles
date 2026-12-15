// Trinairo, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinairo', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbmFpcm8iLCJkIjp7Im0iOiIwMDAwMDEwMDAwMDAwMTAwMTEwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDEwMDAwMDAxMDAxMDAwMDAwMDAwMDEwMDAxMDAwMDAwMDEiLCJnIjoiMDAxMDEyMDAwMzIwMDAwMDIwMjAwMDAwMDAzMDAwMTIwMTAxMjAwMDAwMTAwMDAwMDAwMTAwMTMzMDIwMDAwMDMyMDIwMjAwMDMyMzAyMDAwIn19',
  steps: [
    // 1
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[0,1]] },
    // 2
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[1,2]] },
    // 3
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[3,2]] },
    // 4
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[6,3]] },
    // 5
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[7,3]] },
    // 6
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[8,3]] },
    // 7
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[11,1]] },
    // 8
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[12,2]] },
    // 9
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[13,3]] },
    // 10
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[14,1]] },
    // 11
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[15,3]] },
    // 12
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[17,1]] },
    // 13
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[19,1]] },
    // 14
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[20,1]] },
    // 15
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[21,2]] },
    // 16
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[22,1]] },
    // 17
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[23,2]] },
    // 18
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[24,3]] },
    // 19
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[25,3]] },
    // 20
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[27,2]] },
    // 21
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[28,2]] },
    // 22
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[29,3]] },
    // 23
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[32,3]] },
    // 24
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[34,3]] },
    // 25
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[37,1]] },
    // 26
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[38,3]] },
    // 27
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[39,1]] },
    // 28
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[40,3]] },
    // 29
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[41,3]] },
    // 30
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[43,2]] },
    // 31
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[44,2]] },
    // 32
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[45,3]] },
    // 33
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[46,1]] },
    // 34
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[47,2]] },
    // 35
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[48,3]] },
    // 36
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[49,3]] },
    // 37
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[50,1]] },
    // 38
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[52,2]] },
    // 39
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[53,2]] },
    // 40
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[57,1]] },
    // 41
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[59,3]] },
    // 42
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[60,2]] },
    // 43
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[61,1]] },
    // 44
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[62,2]] },
    // 45
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[63,3]] },
    // 46
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[66,3]] },
    // 47
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[68,1]] },
    // 48
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[70,1]] },
    // 49
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[71,1]] },
    // 50
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[72,1]] },
    // 51
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[76,1]] },
    // 52
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[78,2]] },
    // 53
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[79,1]] },
    // 54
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
