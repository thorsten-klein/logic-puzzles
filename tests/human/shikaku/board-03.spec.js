// Shikaku, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shikaku', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic2hpa2FrdSIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLi4zMi4uLi4uMi4uLi4uLi4uLi4uLi4yLi4uLjIyMy4uLi4uZy4uLjM4Li4uMS4yMzIuLi4uLi4uMi4uLi4uLi4uLi4uLjI4LjguLi4uLjMuLi4yLjQzOC4yLi4zMTEyLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 16 fits in only one rectangle.",
      add: [[0,4,3,7]], remove: [] },
    // 2
    { hint: "This 2 fits in only one rectangle.",
      add: [[0,3,1,3]], remove: [] },
    // 3
    { hint: "This 3 fits in only one rectangle.",
      add: [[4,0,6,0]], remove: [] },
    // 4
    { hint: "This 1 fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 5
    { hint: "This 2 fits in only one rectangle.",
      add: [[4,6,4,7]], remove: [] },
    // 6
    { hint: "This 2 fits in only one rectangle.",
      add: [[7,0,8,0]], remove: [] },
    // 7
    { hint: "This 8 fits in only one rectangle.",
      add: [[5,1,8,2]], remove: [] },
    // 8
    { hint: "This 8 fits in only one rectangle.",
      add: [[1,1,4,2]], remove: [] },
    // 9
    { hint: "This 3 fits in only one rectangle.",
      add: [[0,0,0,2]], remove: [] },
    // 10
    { hint: "This 2 fits in only one rectangle.",
      add: [[2,3,3,3]], remove: [] },
    // 11
    { hint: "This 3 fits in only one rectangle.",
      add: [[1,0,3,0]], remove: [] },
    // 12
    { hint: "This 2 fits in only one rectangle.",
      add: [[8,3,8,4]], remove: [] },
    // 13
    { hint: "This 4 fits in only one rectangle.",
      add: [[5,5,8,5]], remove: [] },
    // 14
    { hint: "This 8 fits in only one rectangle.",
      add: [[4,3,7,4]], remove: [] },
    // 15
    { hint: "This 8 fits in only one rectangle.",
      add: [[6,7,9,8]], remove: [] },
    // 16
    { hint: "This 3 fits in only one rectangle.",
      add: [[3,8,5,8]], remove: [] },
    // 17
    { hint: "This 2 fits in only one rectangle.",
      add: [[1,8,2,8]], remove: [] },
    // 18
    { hint: "This 2 fits in only one rectangle.",
      add: [[5,6,5,7]], remove: [] },
    // 19
    { hint: "This 3 fits in only one rectangle.",
      add: [[5,9,7,9]], remove: [] },
    // 20
    { hint: "This 2 fits in only one rectangle.",
      add: [[3,9,4,9]], remove: [] },
    // 21
    { hint: "This 2 fits in only one rectangle.",
      add: [[1,9,2,9]], remove: [] },
    // 22
    { hint: "This 2 fits in only one rectangle.",
      add: [[0,8,0,9]], remove: [] },
    // 23
    { hint: "This 2 fits in only one rectangle.",
      add: [[8,9,9,9]], remove: [] },
    // 24
    { hint: "This 3 fits in only one rectangle.",
      add: [[9,0,9,2]], remove: [] },
    // 25
    { hint: "This 1 fits in only one rectangle.",
      add: [[9,3,9,3]], remove: [] },
    // 26
    { hint: "This 1 fits in only one rectangle.",
      add: [[9,4,9,4]], remove: [] },
    // 27
    { hint: "This 2 fits in only one rectangle.",
      add: [[9,5,9,6]], remove: [] },
    // 28
    { hint: "This 3 fits in only one rectangle.",
      add: [[6,6,8,6]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
