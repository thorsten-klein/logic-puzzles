// Trinairo, board 02 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinairo', 2, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbmFpcm8iLCJkIjp7Im0iOiIxMDAxMDAxMTAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMTAwMDAxMTAwMDAwMDAwMDAwMDEwMDAwMDEwMDEwMDAwMDAwMDAwMDEiLCJnIjoiMDIwMDAwMjMwMDIwMDMwMDAwMjAwMjAyMDMwMDAwMTAwMDAxMDAwMDAwMDIyMDAwMDAwMDMzMDAwMTAwMTAwMDAwMDAwMDIyMTIyMTAwMDAxIn19',
  steps: [
    // 1
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[0,3]] },
    // 2
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[2,3]] },
    // 3
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[3,2]] },
    // 4
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[4,1]] },
    // 5
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[5,1]] },
    // 6
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[8,1]] },
    // 7
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[9,2]] },
    // 8
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[11,1]] },
    // 9
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[12,3]] },
    // 10
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[14,2]] },
    // 11
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[15,1]] },
    // 12
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[16,1]] },
    // 13
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[17,3]] },
    // 14
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[19,1]] },
    // 15
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[20,1]] },
    // 16
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[22,1]] },
    // 17
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[24,3]] },
    // 18
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[26,3]] },
    // 19
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[27,3]] },
    // 20
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[28,3]] },
    // 21
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[29,3]] },
    // 22
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[31,2]] },
    // 23
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[32,2]] },
    // 24
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[33,2]] },
    // 25
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[34,1]] },
    // 26
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[36,1]] },
    // 27
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[37,3]] },
    // 28
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[38,1]] },
    // 29
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[39,3]] },
    // 30
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[40,1]] },
    // 31
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[41,3]] },
    // 32
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[42,2]] },
    // 33
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[45,2]] },
    // 34
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[46,1]] },
    // 35
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[47,2]] },
    // 36
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[48,3]] },
    // 37
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[49,2]] },
    // 38
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[50,1]] },
    // 39
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[51,1]] },
    // 40
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[54,3]] },
    // 41
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[55,3]] },
    // 42
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[56,2]] },
    // 43
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[58,2]] },
    // 44
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[59,3]] },
    // 45
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[61,1]] },
    // 46
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[62,2]] },
    // 47
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[63,1]] },
    // 48
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[64,1]] },
    // 49
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[65,3]] },
    // 50
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[66,2]] },
    // 51
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[67,3]] },
    // 52
    { hint: "Only A fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[68,1]] },
    // 53
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[69,3]] },
    // 54
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[76,3]] },
    // 55
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[77,3]] },
    // 56
    { hint: "Only C fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[78,3]] },
    // 57
    { hint: "Only B fits here. Its row, its column and the shaded cells rule out the rest.",
      set: [[79,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
