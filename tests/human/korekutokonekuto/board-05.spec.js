// Korekutokonekuto, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6MTAsImMiOjEwLCJpIjoiNDYuLTEsNDQuMywxNi4tMSw5NC4yLDkyLjMsNDIuMiw2Ni4tMSw5Ni4tMSwyLi0xLDkwLi0xLDI0Li0xLDE5Li0xLDU5Li0xLDQwLi0xLDUuLTEsNjguLTEsNTcuLTEsMzUuLTEsNzkuLTEsMjAuLTEsOC4tMSw0OC4tMSIsImIiOiIifX0',
  steps: [
    // 1
    { hint: "This 3 needs every line it can still get.",
      set: [[7,1],[9,1],[14,1]] },
    // 2
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[22,1]] },
    // 3
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[21,1]] },
    // 4
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[17,1]] },
    // 5
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[10,1]] },
    // 6
    { hint: "No simple step is left. These circles are joined here.",
      set: [[0,1]] },
    // 7
    { hint: "No simple step is left. These circles are joined here.",
      set: [[1,1]] },
    // 8
    { hint: "No simple step is left. These circles are joined here.",
      set: [[2,1]] },
    // 9
    { hint: "No simple step is left. These circles are joined here.",
      set: [[3,1]] },
    // 10
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[11,1]] },
    // 11
    { hint: "No simple step is left. These circles are joined here.",
      set: [[4,1]] },
    // 12
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[20,1]] },
    // 13
    { hint: "No simple step is left. These circles are joined here.",
      set: [[5,1]] },
    // 14
    { hint: "No simple step is left. These circles are joined here.",
      set: [[12,1]] },
    // 15
    { hint: "No simple step is left. These circles are joined here.",
      set: [[13,1]] },
    // 16
    { hint: "This 3 needs every line it can still get.",
      set: [[15,1]] },
    // 17
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[24,1]] },
    // 18
    { hint: "No simple step is left. These circles are joined here.",
      set: [[16,1]] },
    // 19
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
