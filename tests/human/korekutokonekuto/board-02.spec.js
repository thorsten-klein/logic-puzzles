// Korekutokonekuto, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6NiwiYyI6NiwiaSI6IjE3LjMsMjkuLTEsMTQuLTEsNS4xLDI3Li0xLDEyLi0xLDIuLTEsMC4tMSIsImIiOiI2In19',
  steps: [
    // 1
    { hint: "This 3 needs every line it can still get.",
      set: [[0,1],[1,1],[2,1]] },
    // 2
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[3,1]] },
    // 3
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[4,1]] },
    // 4
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[7,1]] },
    // 5
    { hint: "No simple step is left. These circles are joined here.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
