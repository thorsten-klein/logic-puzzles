// Korekutokonekuto, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6OSwiYyI6OSwiaSI6IjcxLjIsNjguLTEsNjMuMiwyNi4zLDIxLjMsMTguLTEsMy4zLDAuMiw4Li0xLDQxLi0xLDM5Li0xLDU3Li0xLDU1Li0xLDI4Li0xLDQzLi0xLDMzLi0xLDYxLi0xIiwiYiI6IiJ9fQ',
  steps: [
    // 1
    { hint: "This 2 needs every line it can still get.",
      set: [[0,1],[2,1]] },
    // 2
    { hint: "This 2 needs every line it can still get.",
      set: [[1,1],[6,1]] },
    // 3
    { hint: "This 3 needs every line it can still get.",
      set: [[3,1],[11,1]] },
    // 4
    { hint: "This 3 needs every line it can still get.",
      set: [[7,1],[8,1],[9,1]] },
    // 5
    { hint: "This 2 needs every line it can still get.",
      set: [[10,1]] },
    // 6
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[18,1]] },
    // 7
    { hint: "This 3 needs every line it can still get.",
      set: [[5,1]] },
    // 8
    { hint: "No simple step is left. These circles are joined here.",
      set: [[12,1]] },
    // 9
    { hint: "No simple step is left. These circles are joined here.",
      set: [[13,1]] },
    // 10
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[20,1]] },
    // 11
    { hint: "No simple step is left. These circles are joined here.",
      set: [[14,1]] },
    // 12
    { hint: "No simple step is left. These circles are joined here.",
      set: [[15,1]] },
    // 13
    { hint: "No simple step is left. These circles are joined here.",
      set: [[17,1]] },
    // 14
    { hint: "No simple step is left. These circles are joined here.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
