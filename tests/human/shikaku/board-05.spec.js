// Shikaku, board 05 (size 15), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shikaku', 5, {
  size: 15,
  id: 'eyJ2IjoxLCJnIjoic2hpa2FrdSIsImQiOnsiciI6MTUsImMiOjE1LCJnIjoiMjYuLi4uNC4uLi4uLi4yLi4uLmcuLi4uLi5jLi4uLi4uLi4uLi40NC4uLi4uLi4uLi4uLi4uLi4uLi4uYy4uLi4uLi4uMTYuLi4uLi4uLjguLjEuLi4uLjM0Li4uLi4uMi40Ljg2LjIuLmcuLi4uLjIuLi4uLi4uLi4uLi4uMzIzLi4uLjIyMy4uLi4uLi4uMi40Li4uLi4uLi4uLjMuLi4uMjIuLi4uLi40Mi40Li4uLi4uMmMuLjQuMi4uLi4uLjI0Li4uLjQyLjIuLjguLi4uMi4xLjIuMS4uLjIuODIyIn19',
  steps: [
    // 1
    { hint: "This 2 fits in only one rectangle.",
      add: [[0,0,1,0]], remove: [] },
    // 2
    { hint: "This 1 fits in only one rectangle.",
      add: [[4,9,4,9]], remove: [] },
    // 3
    { hint: "This 1 fits in only one rectangle.",
      add: [[5,7,5,7]], remove: [] },
    // 4
    { hint: "This 2 fits in only one rectangle.",
      add: [[8,7,9,7]], remove: [] },
    // 5
    { hint: "This 4 fits in only one rectangle.",
      add: [[13,1,13,4]], remove: [] },
    // 6
    { hint: "This 12 fits in only one rectangle.",
      add: [[9,1,12,3]], remove: [] },
    // 7
    { hint: "This 4 fits in only one rectangle.",
      add: [[9,4,12,4]], remove: [] },
    // 8
    { hint: "This 1 fits in only one rectangle.",
      add: [[14,2,14,2]], remove: [] },
    // 9
    { hint: "This 1 fits in only one rectangle.",
      add: [[14,6,14,6]], remove: [] },
    // 10
    { hint: "This 8 fits in only one rectangle.",
      add: [[11,11,14,12]], remove: [] },
    // 11
    { hint: "This 8 fits in only one rectangle.",
      add: [[10,9,13,10]], remove: [] },
    // 12
    { hint: "This 8 fits in only one rectangle.",
      add: [[5,9,8,10]], remove: [] },
    // 13
    { hint: "This 2 fits in only one rectangle.",
      add: [[14,9,14,10]], remove: [] },
    // 14
    { hint: "This 2 fits in only one rectangle.",
      add: [[13,13,14,13]], remove: [] },
    // 15
    { hint: "This 2 fits in only one rectangle.",
      add: [[11,13,12,13]], remove: [] },
    // 16
    { hint: "This 2 fits in only one rectangle.",
      add: [[13,14,14,14]], remove: [] },
    // 17
    { hint: "This 4 fits in only one rectangle.",
      add: [[9,14,12,14]], remove: [] },
    // 18
    { hint: "This 2 fits in only one rectangle.",
      add: [[7,14,8,14]], remove: [] },
    // 19
    { hint: "This 2 fits in only one rectangle.",
      add: [[9,13,10,13]], remove: [] },
    // 20
    { hint: "Only this 2 can cover the marked cell, and only this rectangle does it.",
      add: [[0,14,1,14]], remove: [] },
    // 21
    { hint: "Only this 12 can cover the marked cell, and only this rectangle does it.",
      add: [[0,10,2,13]], remove: [] },
    // 22
    { hint: "This 4 fits in only one rectangle.",
      add: [[0,9,3,9]], remove: [] },
    // 23
    { hint: "This 6 fits in only one rectangle.",
      add: [[3,10,4,12]], remove: [] },
    // 24
    { hint: "Only this 6 can cover the marked cell, and only this rectangle does it.",
      add: [[0,1,1,3]], remove: [] },
    // 25
    { hint: "This 16 fits in only one rectangle.",
      add: [[1,4,4,7]], remove: [] },
    // 26
    { hint: "This 16 fits in only one rectangle.",
      add: [[5,0,8,3]], remove: [] },
    // 27
    { hint: "This 12 fits in only one rectangle.",
      add: [[2,0,4,3]], remove: [] },
    // 28
    { hint: "This 8 fits in only one rectangle.",
      add: [[5,4,8,5]], remove: [] },
    // 29
    { hint: "This 3 fits in only one rectangle.",
      add: [[9,0,11,0]], remove: [] },
    // 30
    { hint: "This 4 fits in only one rectangle.",
      add: [[9,5,12,5]], remove: [] },
    // 31
    { hint: "This 2 fits in only one rectangle.",
      add: [[12,0,13,0]], remove: [] },
    // 32
    { hint: "This 2 fits in only one rectangle.",
      add: [[14,0,14,1]], remove: [] },
    // 33
    { hint: "Only this 4 can cover the marked cell, and only this rectangle does it.",
      add: [[0,4,0,7]], remove: [] },
    // 34
    { hint: "Only this 4 can cover the marked cell, and only this rectangle does it.",
      add: [[0,8,3,8]], remove: [] },
    // 35
    { hint: "This 4 fits in only one rectangle.",
      add: [[4,8,7,8]], remove: [] },
    // 36
    { hint: "This 3 fits in only one rectangle.",
      add: [[8,8,10,8]], remove: [] },
    // 37
    { hint: "This 2 fits in only one rectangle.",
      add: [[9,9,9,10]], remove: [] },
    // 38
    { hint: "This 3 fits in only one rectangle.",
      add: [[10,7,12,7]], remove: [] },
    // 39
    { hint: "This 2 fits in only one rectangle.",
      add: [[10,6,11,6]], remove: [] },
    // 40
    { hint: "This 3 fits in only one rectangle.",
      add: [[7,6,9,6]], remove: [] },
    // 41
    { hint: "This 2 fits in only one rectangle.",
      add: [[6,7,7,7]], remove: [] },
    // 42
    { hint: "This 2 fits in only one rectangle.",
      add: [[5,6,6,6]], remove: [] },
    // 43
    { hint: "This 4 fits in only one rectangle.",
      add: [[11,8,14,8]], remove: [] },
    // 44
    { hint: "This 2 fits in only one rectangle.",
      add: [[12,6,13,6]], remove: [] },
    // 45
    { hint: "This 2 fits in only one rectangle.",
      add: [[13,5,14,5]], remove: [] },
    // 46
    { hint: "This 2 fits in only one rectangle.",
      add: [[13,7,14,7]], remove: [] },
    // 47
    { hint: "This 2 fits in only one rectangle.",
      add: [[14,3,14,4]], remove: [] },
    // 48
    { hint: "Only this 4 can cover the marked cell, and only this rectangle does it.",
      add: [[2,14,5,14]], remove: [] },
    // 49
    { hint: "Only this 3 can cover the marked cell, and only this rectangle does it.",
      add: [[3,13,5,13]], remove: [] },
    // 50
    { hint: "Only this 6 can cover the marked cell, and only this rectangle does it.",
      add: [[5,11,7,12]], remove: [] },
    // 51
    { hint: "This 4 fits in only one rectangle.",
      add: [[8,11,9,12]], remove: [] },
    // 52
    { hint: "This 2 fits in only one rectangle.",
      add: [[7,13,8,13]], remove: [] },
    // 53
    { hint: "This 2 fits in only one rectangle.",
      add: [[6,13,6,14]], remove: [] },
    // 54
    { hint: "This 2 fits in only one rectangle.",
      add: [[10,11,10,12]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
