// Nondango, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjcsImMiOjcsImciOiIwNDA0MDgwODA2MDYwMzA0MDQwODA4MDYwNzAzMDkwNDA0MDgwZDBkMGQwOTA0MDQwYzBjMGQwZDA5MDQwYjBjMGMwMjBkMDAwMDBhMDIwMjAyMDUwMDAxMGEwYTA1MDUwNSIsIm8iOiIxMTAxMDExMTExMTExMTExMDAwMTEwMDEwMTAwMDExMTAxMTAwMTExMTExMTExMTExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[42,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[43,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[12,1]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[14,1]] },
    // 5
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[30,1]] },
    // 6
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[44,2]] },
    // 7
    { hint: "Suppose A1 is a black circle.\nThen B1, A2, B2, B3, C4 and B5 are white circles, since this region already has its black circle.\nNow a rule is broken at B1, B2 and B3: Three white circles in a row are not allowed. This one is black. So A1 is a white circle.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose B1 is a black circle.\nThen A2, B2, B3, C4 and B5 are white circles, since this region already has its black circle.\nNow a rule is broken at A2, B3 and C4: Three white circles in a row are not allowed. This one is black. So B1 is a white circle.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose A2 is a black circle.\nThen B2, B3, C4 and B5 are white circles, since this region already has its black circle.\nNow a rule is broken at B1, B2 and B3: Three white circles in a row are not allowed. This one is black. So A2 is a white circle.",
      set: [[7,2]] },
    // 10
    { hint: "Suppose B2 is a black circle.\nThen B3, C4 and B5 are white circles, since this region already has its black circle.\nNow a rule is broken at A2, B3 and C4: Three white circles in a row are not allowed. This one is black. So B2 is a white circle.",
      set: [[8,2]] },
    // 11
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[15,1]] },
    // 12
    { hint: "This region already has its black circle.",
      set: [[23,2],[29,2]] },
    // 13
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[9,1]] },
    // 14
    { hint: "This region already has its black circle.",
      set: [[3,2],[10,2]] },
    // 15
    { hint: "Suppose F5 is a black circle.\nThen D6, E6 and F6 are white circles, since this region already has its black circle.\nNow a rule is broken at D6, E6 and F6: Three white circles in a row are not allowed. This one is black. So F5 is a white circle.",
      set: [[33,2]] },
    // 16
    { hint: "Suppose G6 is a black circle.\nThen E7, F7 and G7 are white circles, since this region already has its black circle.\nNow a rule is broken at E7, F7 and G7: Three white circles in a row are not allowed. This one is black. So G6 is a white circle.",
      set: [[41,2]] },
    // 17
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[25,1]] },
    // 18
    { hint: "This region already has its black circle.",
      set: [[31,2]] },
    // 19
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[39,1]] },
    // 20
    { hint: "This region already has its black circle.",
      set: [[38,2],[40,2]] },
    // 21
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[45,1]] },
    // 22
    { hint: "This region already has its black circle.",
      set: [[37,2]] },
    // 23
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[47,1]] },
    // 24
    { hint: "This region already has its black circle.",
      set: [[46,2],[48,2]] },
    // 25
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[34,1]] },
    // 26
    { hint: "This region already has its black circle.",
      set: [[19,2],[20,2]] },
    // 27
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[11,1]] },
    // 28
    { hint: "This region already has its black circle.",
      set: [[5,2]] },
    // 29
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[13,2]] },
    // 30
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
