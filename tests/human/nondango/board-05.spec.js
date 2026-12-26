// Nondango, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjcsImMiOjcsImciOiIwNDA0MDEwMTA4MDgwYjA0MDQwYTAxMDgwODBiMDQwNDBhMGQwMzAwMGIwNDA0MDQwMzAzMDMwOTA0MDQwNTA2MDIwMjA5MGMwNTA1MDYwNjAyMDkwYzA1MDUwNTA3MDcwNyIsIm8iOiIwMTEwMDAxMTAxMTExMDAxMDEwMTAxMTExMDExMTAxMTExMDAxMDExMDAxMTEwMTExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[19,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[27,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[9,1]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[6,1]] },
    // 5
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[42,1]] },
    // 6
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[17,1]] },
    // 7
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[1,2]] },
    // 8
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[11,2]] },
    // 9
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[12,1]] },
    // 10
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[26,2]] },
    // 11
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[24,1]] },
    // 12
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[10,2]] },
    // 13
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[2,1]] },
    // 14
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[31,2]] },
    // 15
    { hint: "Suppose A2 is a black circle.\nThen B3, A4, B4, C4 and A5 are white circles, since this region already has its black circle.\nNow a rule is broken at B3, C4 and D5: Three white circles in a row are not allowed. This one is black. So A2 is a white circle.",
      set: [[7,2]] },
    // 16
    { hint: "Suppose B3 is a black circle.\nThen A4, B4, C4 and A5 are white circles, since this region already has its black circle.\nNow a rule is broken at A4, B4 and C4: Three white circles in a row are not allowed. This one is black. So B3 is a white circle.",
      set: [[15,2]] },
    // 17
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[23,1]] },
    // 18
    { hint: "This region already has its black circle.",
      set: [[21,2],[22,2],[28,2]] },
    // 19
    { hint: "Suppose C5 is a black circle.\nThen B6, B7 and C7 are white circles, since this region already has its black circle.\nNow a rule is broken at A5, B6 and C7: Three white circles in a row are not allowed. This one is black. So C5 is a white circle.",
      set: [[30,2]] },
    // 20
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[38,1]] },
    // 21
    { hint: "This region already has its black circle.",
      set: [[39,2]] },
    // 22
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[32,1]] },
    // 23
    { hint: "This region already has its black circle.",
      set: [[33,2]] },
    // 24
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[47,1]] },
    // 25
    { hint: "This region already has its black circle.",
      set: [[46,2],[48,2]] },
    // 26
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[44,2]] },
    // 27
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
