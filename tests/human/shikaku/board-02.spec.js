// Shikaku, board 02 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shikaku', 2, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hpa2FrdSIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uMzEuLi4xLi42Mi4uLi4zLi4uLmMuLi4uLjIuLi4zLmMuLi4uLi4uLi4uMy4uLi4uLjMuLjYzLi4uLi4uNC4ifX0',
  steps: [
    // 1
    { hint: "This 3 fits in only one rectangle.",
      add: [[0,0,0,2]], remove: [] },
    // 2
    { hint: "This 1 fits in only one rectangle.",
      add: [[0,3,0,3]], remove: [] },
    // 3
    { hint: "This 1 fits in only one rectangle.",
      add: [[0,7,0,7]], remove: [] },
    // 4
    { hint: "Only this 12 can cover the marked cell, and only this rectangle does it.",
      add: [[0,4,3,6]], remove: [] },
    // 5
    { hint: "This 2 fits in only one rectangle.",
      add: [[1,3,2,3]], remove: [] },
    // 6
    { hint: "This 6 fits in only one rectangle.",
      add: [[4,5,6,6]], remove: [] },
    // 7
    { hint: "Only this 3 can cover the marked cell, and only this rectangle does it.",
      add: [[1,0,3,0]], remove: [] },
    // 8
    { hint: "Only this 6 can cover the marked cell, and only this rectangle does it.",
      add: [[1,1,3,2]], remove: [] },
    // 9
    { hint: "This 2 fits in only one rectangle.",
      add: [[3,3,4,3]], remove: [] },
    // 10
    { hint: "This 12 fits in only one rectangle.",
      add: [[4,0,7,2]], remove: [] },
    // 11
    { hint: "This 3 fits in only one rectangle.",
      add: [[5,3,7,3]], remove: [] },
    // 12
    { hint: "This 4 fits in only one rectangle.",
      add: [[7,4,7,7]], remove: [] },
    // 13
    { hint: "This 3 fits in only one rectangle.",
      add: [[4,4,6,4]], remove: [] },
    // 14
    { hint: "This 3 fits in only one rectangle.",
      add: [[4,7,6,7]], remove: [] },
    // 15
    { hint: "This 3 fits in only one rectangle.",
      add: [[1,7,3,7]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
