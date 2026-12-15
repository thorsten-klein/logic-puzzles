// Korekutokonekuto, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6OCwiYyI6OCwiaSI6IjYwLi0xLDIwLi0xLDE4Li0xLDUwLi0xLDU3Li0xLDMzLi0xLDkuLTEsNC4tMSwyMi4yLDYyLjEsMi4tMSwxMS4tMSw3Li0xLDM5Li0xIiwiYiI6IiJ9fQ',
  steps: [
    // 1
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[4,1]] },
    // 2
    { hint: "This 2 needs every line it can still get.",
      set: [[1,1],[12,1]] },
    // 3
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[8,1]] },
    // 4
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[15,1]] },
    // 5
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[13,1]] },
    // 6
    { hint: "No simple step is left. These circles are joined here.",
      set: [[2,1]] },
    // 7
    { hint: "No simple step is left. These circles are joined here.",
      set: [[3,1]] },
    // 8
    { hint: "No simple step is left. These circles are joined here.",
      set: [[5,1]] },
    // 9
    { hint: "No simple step is left. These circles are joined here.",
      set: [[7,1]] },
    // 10
    { hint: "No simple step is left. These circles are joined here.",
      set: [[9,1]] },
    // 11
    { hint: "No simple step is left. These circles are joined here.",
      set: [[10,1]] },
    // 12
    { hint: "No simple step is left. These circles are joined here.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
