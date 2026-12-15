// Tontonbeya, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6OCwiZyI6IjAwMDAwMDAzMGUwZTBlMDkwODAzMDMwMzAzMDMwOTA5MDgwODAxMGEwYTAzMDkwOTA4MDgwODBhMGEwNzA5MDIwNjA2MDgwYTBhMDcwNTBjMDYwNjA2MGEwZDA3MGMwYzA2MDYwNjBkMGQwNzA3MDcwNjA2MGQwZDBiMDQwZjBmIiwidiI6IjAyMDAwMDAwMDAwMDAxMDAwMjAwMDAwMDAwMDAwMDAxMTAwMzAwMDAxMDAwMDMwMDAwMzAwMDAwMDExMTAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A circle goes here.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is left. A circle goes here.",
      set: [[2,2]] },
    // 3
    { hint: "No simple step is left. A circle goes here.",
      set: [[8,2]] },
    // 4
    { hint: "No simple step is left. A circle goes here.",
      set: [[16,2]] },
    // 5
    { hint: "No simple step is left. A circle goes here.",
      set: [[24,2]] },
    // 6
    { hint: "No simple step is left. A circle goes here.",
      set: [[25,2]] },
    // 7
    { hint: "No simple step is left. A circle goes here.",
      set: [[26,2]] },
    // 8
    { hint: "No simple step is left. A circle goes here.",
      set: [[34,2]] },
    // 9
    { hint: "No simple step is left. A square goes here.",
      set: [[3,1]] },
    // 10
    { hint: "No simple step is left. A square goes here.",
      set: [[9,1]] },
    // 11
    { hint: "No simple step is left. A square goes here.",
      set: [[10,1]] },
    // 12
    { hint: "No simple step is left. A square goes here.",
      set: [[11,1]] },
    // 13
    { hint: "No simple step is left. A square goes here.",
      set: [[12,1]] },
    // 14
    { hint: "No simple step is left. A square goes here.",
      set: [[21,1]] },
    // 15
    { hint: "No simple step is left. A square goes here.",
      set: [[18,1]] },
    // 16
    { hint: "No simple step is left. A triangle goes here.",
      set: [[33,3]] },
    // 17
    { hint: "No simple step is left. A triangle goes here.",
      set: [[41,3]] },
    // 18
    { hint: "No simple step is left. A triangle goes here.",
      set: [[42,3]] },
    // 19
    { hint: "No simple step is left. A square goes here.",
      set: [[48,1]] },
    // 20
    { hint: "No simple step is left. A triangle goes here.",
      set: [[49,3]] },
    // 21
    { hint: "No simple step is left. A square goes here.",
      set: [[56,1]] },
    // 22
    { hint: "No simple step is left. A triangle goes here.",
      set: [[19,3]] },
    // 23
    { hint: "No simple step is left. A triangle goes here.",
      set: [[20,3]] },
    // 24
    { hint: "No simple step is left. A triangle goes here.",
      set: [[27,3]] },
    // 25
    { hint: "No simple step is left. A triangle goes here.",
      set: [[28,3]] },
    // 26
    { hint: "No simple step is left. A triangle goes here.",
      set: [[36,3]] },
    // 27
    { hint: "No simple step is left. A triangle goes here.",
      set: [[43,3]] },
    // 28
    { hint: "No simple step is left. A triangle goes here.",
      set: [[4,3]] },
    // 29
    { hint: "No simple step is left. A triangle goes here.",
      set: [[5,3]] },
    // 30
    { hint: "No simple step is left. A triangle goes here.",
      set: [[6,3]] },
    // 31
    { hint: "No simple step is left. A square goes here.",
      set: [[7,1]] },
    // 32
    { hint: "No simple step is left. A triangle goes here.",
      set: [[14,3]] },
    // 33
    { hint: "No simple step is left. A square goes here.",
      set: [[15,1]] },
    // 34
    { hint: "No simple step is left. A triangle goes here.",
      set: [[22,3]] },
    // 35
    { hint: "No simple step is left. A square goes here.",
      set: [[23,1]] },
    // 36
    { hint: "No simple step is left. A triangle goes here.",
      set: [[30,3]] },
    // 37
    { hint: "No simple step is left. A circle goes here.",
      set: [[29,2]] },
    // 38
    { hint: "No simple step is left. A circle goes here.",
      set: [[37,2]] },
    // 39
    { hint: "No simple step is left. A triangle goes here.",
      set: [[53,3]] },
    // 40
    { hint: "No simple step is left. A square goes here.",
      set: [[54,1]] },
    // 41
    { hint: "No simple step is left. A square goes here.",
      set: [[55,1]] },
    // 42
    { hint: "No simple step is left. A square goes here.",
      set: [[44,1]] },
    // 43
    { hint: "No simple step is left. A square goes here.",
      set: [[51,1]] },
    // 44
    { hint: "No simple step is left. A square goes here.",
      set: [[52,1]] },
    // 45
    { hint: "No simple step is left. A circle goes here.",
      set: [[38,2]] },
    // 46
    { hint: "No simple step is left. A triangle goes here.",
      set: [[39,3]] },
    // 47
    { hint: "No simple step is left. A triangle goes here.",
      set: [[46,3]] },
    // 48
    { hint: "No simple step is left. A triangle goes here.",
      set: [[47,3]] },
    // 49
    { hint: "No simple step is left. A circle goes here.",
      set: [[61,2]] },
    // 50
    { hint: "No simple step is left. A square goes here.",
      set: [[62,1]] },
    // 51
    { hint: "No simple step is left. A square goes here.",
      set: [[63,1]] },
    // 52
    { hint: "No simple step is left. A circle goes here.",
      set: [[60,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
