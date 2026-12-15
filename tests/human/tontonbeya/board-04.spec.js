// Tontonbeya, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NywiZyI6IjAwMDIwNTAzMDMwMzAzMDEwNTA1MDcwNzA3MDMwMTA1MDQwNDA3MDkwOTA4MDgwNDA0MDQwOTA5MDgwODA0MDQwNDA5MDkwODA4MDQwYTBhMGIwYjA2MDYwNjA2MDYwYjBiIiwidiI6IjAwMDAwMjAxMDMxMDAwMDMwMDAwMDAwMDAwMDMwMjExMDAwMDMwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A square goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. A circle goes here.",
      set: [[14,2]] },
    // 3
    { hint: "No simple step is left. A triangle goes here.",
      set: [[1,3]] },
    // 4
    { hint: "No simple step is left. A triangle goes here.",
      set: [[2,3]] },
    // 5
    { hint: "No simple step is left. A triangle goes here.",
      set: [[8,3]] },
    // 6
    { hint: "No simple step is left. A circle goes here.",
      set: [[21,2]] },
    // 7
    { hint: "No simple step is left. A circle goes here.",
      set: [[22,2]] },
    // 8
    { hint: "No simple step is left. A triangle goes here.",
      set: [[28,3]] },
    // 9
    { hint: "No simple step is left. A triangle goes here.",
      set: [[35,3]] },
    // 10
    { hint: "No simple step is left. A circle goes here.",
      set: [[3,2]] },
    // 11
    { hint: "No simple step is left. A circle goes here.",
      set: [[4,2]] },
    // 12
    { hint: "No simple step is left. A circle goes here.",
      set: [[6,2]] },
    // 13
    { hint: "No simple step is left. A circle goes here.",
      set: [[13,2]] },
    // 14
    { hint: "No simple step is left. A square goes here.",
      set: [[16,1]] },
    // 15
    { hint: "No simple step is left. A square goes here.",
      set: [[17,1]] },
    // 16
    { hint: "No simple step is left. A square goes here.",
      set: [[23,1]] },
    // 17
    { hint: "No simple step is left. A square goes here.",
      set: [[24,1]] },
    // 18
    { hint: "No simple step is left. A square goes here.",
      set: [[25,1]] },
    // 19
    { hint: "No simple step is left. A square goes here.",
      set: [[32,1]] },
    // 20
    { hint: "No simple step is left. A square goes here.",
      set: [[37,1]] },
    // 21
    { hint: "No simple step is left. A square goes here.",
      set: [[11,1]] },
    // 22
    { hint: "No simple step is left. A square goes here.",
      set: [[12,1]] },
    // 23
    { hint: "No simple step is left. A square goes here.",
      set: [[18,1]] },
    // 24
    { hint: "No simple step is left. A triangle goes here.",
      set: [[42,3]] },
    // 25
    { hint: "No simple step is left. A triangle goes here.",
      set: [[43,3]] },
    // 26
    { hint: "No simple step is left. A triangle goes here.",
      set: [[44,3]] },
    // 27
    { hint: "No simple step is left. A triangle goes here.",
      set: [[45,3]] },
    // 28
    { hint: "No simple step is left. A triangle goes here.",
      set: [[46,3]] },
    // 29
    { hint: "No simple step is left. A circle goes here.",
      set: [[19,2]] },
    // 30
    { hint: "No simple step is left. A circle goes here.",
      set: [[20,2]] },
    // 31
    { hint: "No simple step is left. A circle goes here.",
      set: [[26,2]] },
    // 32
    { hint: "No simple step is left. A triangle goes here.",
      set: [[33,3]] },
    // 33
    { hint: "No simple step is left. A triangle goes here.",
      set: [[34,3]] },
    // 34
    { hint: "No simple step is left. A circle goes here.",
      set: [[38,2]] },
    // 35
    { hint: "No simple step is left. A circle goes here.",
      set: [[39,2]] },
    // 36
    { hint: "No simple step is left. A circle goes here.",
      set: [[40,2]] },
    // 37
    { hint: "No simple step is left. A triangle goes here.",
      set: [[41,3]] },
    // 38
    { hint: "No simple step is left. A circle goes here.",
      set: [[47,2]] },
    // 39
    { hint: "No simple step is left. A triangle goes here.",
      set: [[48,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
