// Shikaku, board 04 (size 13), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shikaku', 4, {
  size: 13,
  id: 'eyJ2IjoxLCJnIjoic2hpa2FrdSIsImQiOnsiciI6MTMsImMiOjEzLCJnIjoiLi4uLi40Li4zLi4uLi4uLi4uLjIyLi4uLi4uLi4uMy4uMi4uLi4uLmcuLi4uLi4uLmcuLi4uLi4uLmMuLi4yLi4uLi4uLi4uLi4uLjQuLi4uYy4uLjM0Li4uMi4uLjIuLi4uLi4uMy4uLi4zLmMuLjI4Li4yLi4uLjQuLi40NC4uLi4uYy4uLi4uLi4yLjIyMy4uLjIuMi4uMTIyLjIuMi4xMS4uLi4yLiJ9fQ',
  steps: [
    // 1
    { hint: "This 16 fits in only one rectangle.",
      add: [[0,9,3,12]], remove: [] },
    // 2
    { hint: "This 8 fits in only one rectangle.",
      add: [[5,9,8,10]], remove: [] },
    // 3
    { hint: "This 4 fits in only one rectangle.",
      add: [[4,11,5,12]], remove: [] },
    // 4
    { hint: "This 2 fits in only one rectangle.",
      add: [[4,9,4,10]], remove: [] },
    // 5
    { hint: "This 1 fits in only one rectangle.",
      add: [[11,10,11,10]], remove: [] },
    // 6
    { hint: "This 2 fits in only one rectangle.",
      add: [[10,11,11,11]], remove: [] },
    // 7
    { hint: "This 2 fits in only one rectangle.",
      add: [[9,12,10,12]], remove: [] },
    // 8
    { hint: "This 4 fits in only one rectangle.",
      add: [[9,9,12,9]], remove: [] },
    // 9
    { hint: "This 2 fits in only one rectangle.",
      add: [[9,10,10,10]], remove: [] },
    // 10
    { hint: "This 2 fits in only one rectangle.",
      add: [[11,12,12,12]], remove: [] },
    // 11
    { hint: "This 1 fits in only one rectangle.",
      add: [[12,5,12,5]], remove: [] },
    // 12
    { hint: "This 1 fits in only one rectangle.",
      add: [[12,6,12,6]], remove: [] },
    // 13
    { hint: "This 2 fits in only one rectangle.",
      add: [[12,10,12,11]], remove: [] },
    // 14
    { hint: "Only this 12 can cover the marked cell, and only this rectangle does it.",
      add: [[7,0,10,2]], remove: [] },
    // 15
    { hint: "This 2 fits in only one rectangle.",
      add: [[7,3,7,4]], remove: [] },
    // 16
    { hint: "This 3 fits in only one rectangle.",
      add: [[8,3,10,3]], remove: [] },
    // 17
    { hint: "This 2 fits in only one rectangle.",
      add: [[11,0,12,0]], remove: [] },
    // 18
    { hint: "This 3 fits in only one rectangle.",
      add: [[11,1,11,3]], remove: [] },
    // 19
    { hint: "This 2 fits in only one rectangle.",
      add: [[12,1,12,2]], remove: [] },
    // 20
    { hint: "This 2 fits in only one rectangle.",
      add: [[12,3,12,4]], remove: [] },
    // 21
    { hint: "Only this 16 can cover the marked cell, and only this rectangle does it.",
      add: [[0,0,3,3]], remove: [] },
    // 22
    { hint: "Only this 12 can cover the marked cell, and only this rectangle does it.",
      add: [[4,0,6,3]], remove: [] },
    // 23
    { hint: "Only this 4 can cover the marked cell, and only this rectangle does it.",
      add: [[3,8,6,8]], remove: [] },
    // 24
    { hint: "Only this 12 can cover the marked cell, and only this rectangle does it.",
      add: [[3,4,6,6]], remove: [] },
    // 25
    { hint: "This 12 fits in only one rectangle.",
      add: [[7,5,10,7]], remove: [] },
    // 26
    { hint: "This 3 fits in only one rectangle.",
      add: [[4,7,6,7]], remove: [] },
    // 27
    { hint: "This 2 fits in only one rectangle.",
      add: [[7,8,8,8]], remove: [] },
    // 28
    { hint: "This 4 fits in only one rectangle.",
      add: [[8,4,11,4]], remove: [] },
    // 29
    { hint: "This 4 fits in only one rectangle.",
      add: [[9,8,12,8]], remove: [] },
    // 30
    { hint: "This 2 fits in only one rectangle.",
      add: [[11,5,11,6]], remove: [] },
    // 31
    { hint: "This 2 fits in only one rectangle.",
      add: [[11,7,12,7]], remove: [] },
    // 32
    { hint: "Only this 3 can cover the marked cell, and only this rectangle does it.",
      add: [[2,4,2,6]], remove: [] },
    // 33
    { hint: "Only this 4 can cover the marked cell, and only this rectangle does it.",
      add: [[0,4,1,5]], remove: [] },
    // 34
    { hint: "This 2 fits in only one rectangle.",
      add: [[0,6,1,6]], remove: [] },
    // 35
    { hint: "This 3 fits in only one rectangle.",
      add: [[0,8,2,8]], remove: [] },
    // 36
    { hint: "This 2 fits in only one rectangle.",
      add: [[0,7,1,7]], remove: [] },
    // 37
    { hint: "This 2 fits in only one rectangle.",
      add: [[2,7,3,7]], remove: [] },
    // 38
    { hint: "Only this 3 can cover the marked cell, and only this rectangle does it.",
      add: [[7,11,9,11]], remove: [] },
    // 39
    { hint: "This 2 fits in only one rectangle.",
      add: [[7,12,8,12]], remove: [] },
    // 40
    { hint: "This 2 fits in only one rectangle.",
      add: [[6,11,6,12]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
