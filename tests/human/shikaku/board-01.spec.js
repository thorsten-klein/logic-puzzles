// Shikaku, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shikaku', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpa2FrdSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii5jLjQzLi4uLi4uLi4uLi4uLi4yLjQuLi4ifX0',
  steps: [
    // 1
    { hint: "This 12 fits in only one rectangle.",
      add: [[0,0,3,2]], remove: [] },
    // 2
    { hint: "This 4 fits in only one rectangle.",
      add: [[0,3,3,3]], remove: [] },
    // 3
    { hint: "This 3 fits in only one rectangle.",
      add: [[0,4,2,4]], remove: [] },
    // 4
    { hint: "This 2 fits in only one rectangle.",
      add: [[3,4,4,4]], remove: [] },
    // 5
    { hint: "This 4 fits in only one rectangle.",
      add: [[4,0,4,3]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
