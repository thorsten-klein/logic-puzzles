// Nondango, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjYsImMiOjYsImciOiIwMzAzMDAwMDAxMDEwMzAzMDAwMDAwMDEwNTAyMDcwNzA5MDEwNTA1MDgwNjA5MDEwNTA4MDgwNjA4MDEwNDA4MDgwODA4MDgiLCJvIjoiMDAwMTEwMTExMTExMTExMDExMTAxMDExMTAxMTAxMTExMTAxIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[13,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[30,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[27,1]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[14,1]] },
    // 5
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[12,2]] },
    // 6
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[20,2]] },
    // 7
    { hint: "Suppose D1 is a black circle.\nThen C2, D2 and E2 are white circles, since this region already has its black circle.\nNow a rule is broken at C2, D2 and E2: Three white circles in a row are not allowed. This one is black. So D1 is a white circle.",
      set: [[3,2]] },
    // 8
    { hint: "Suppose E1 is a black circle.\nThen F2, F3, F4 and F5 are white circles, since this region already has its black circle.\nNow a rule is broken at F2, F3 and F4: Three white circles in a row are not allowed. This one is black. So E1 is a white circle.",
      set: [[4,2]] },
    // 9
    { hint: "Suppose F2 is a black circle.\nThen F3, F4 and F5 are white circles, since this region already has its black circle.\nNow a rule is broken at F3, F4 and F5: Three white circles in a row are not allowed. This one is black. So F2 is a white circle.",
      set: [[11,2]] },
    // 10
    { hint: "Suppose C2 is a black circle.\nThen D2 and E2 are white circles, since this region already has its black circle.\nNow a rule is broken at D2, E2 and F2: Three white circles in a row are not allowed. This one is black. So C2 is a white circle.",
      set: [[8,2]] },
    // 11
    { hint: "Suppose C5 is a black circle.\nThen B6, C6, D6 and F6 are white circles, since this region already has its black circle.\nNow a rule is broken at B6, C6 and D6: Three white circles in a row are not allowed. This one is black. So C5 is a white circle.",
      set: [[26,2]] },
    // 12
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[32,1]] },
    // 13
    { hint: "This region already has its black circle.",
      set: [[31,2],[33,2],[35,2]] },
    // 14
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[22,2]] },
    // 15
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[16,1]] },
    // 16
    { hint: "Suppose F3 is a black circle.\nThen F4 and F5 are white circles, since this region already has its black circle.\nNow a rule is broken at F4, F5 and F6: Three white circles in a row are not allowed. This one is black. So F3 is a white circle.",
      set: [[17,2]] },
    // 17
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[10,1]] },
    // 18
    { hint: "This region already has its black circle.",
      set: [[9,2]] },
    // 19
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[7,1]] },
    // 20
    { hint: "This region already has its black circle.",
      set: [[6,2]] },
    // 21
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[18,1]] },
    // 22
    { hint: "This region already has its black circle.",
      set: [[24,2]] },
    // 23
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
