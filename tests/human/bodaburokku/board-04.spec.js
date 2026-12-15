// Bodaburokku, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjYsIm0iOiIzLDAsMCwwLDAsMCwwLDAsNiwwLDQsMCwwLDAsMCw3LDAsMCwwLDUsMCw3LDEsMCwwLDUsMiwwLDAsMCwwLDAsMCwwLDAsMCIsImQiOiIwMDAxMDAwMTEwMTAwMDAwMTEwMDAwMDAwMTAwMDAxMTAwMTAwMDEwMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[3,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[4,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[5,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[11,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[14,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[15,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[16,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[18,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[24,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[28,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[31,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[35,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[38,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[39,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[40,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[41,1]] },
    // 18
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[43,1]] },
    // 19
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[46,1]] },
    // 20
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[48,1]] },
    // 21
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[49,1]] },
    // 22
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
