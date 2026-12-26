// Four Winds, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('four-winds', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZm91ci13aW5kcyIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4uLi4wNy4uLi4uLi4uLi4uLjA3Li4uLi4uLi4uLi4uLi4uLi4uMDcuLjA4Li4uLi4uLi4uLi4uLi4uLi4uLi4wNS4uLi4uLjAzMDkuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMDYwNC4uLi4uLjAzMDEuLjAxIn19',
  steps: [
    // 1
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[25,1],[26,1],[27,1],[28,1]] },
    // 2
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[11,1],[10,1]] },
    // 3
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[13,1]] },
    // 4
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[4,1],[3,1],[2,1],[1,1],[0,1]] },
    // 5
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[6,1],[7,1]] },
    // 6
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[9,1]] },
    // 7
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[14,1]] },
    // 8
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[21,1]] },
    // 9
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[29,1]] },
    // 10
    { hint: "This 9 can not reach its total in the other directions. These lines must run out from it.",
      set: [[41,1],[42,1],[43,1],[44,1],[45,1],[46,1],[47,1]] },
    // 11
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[20,1],[19,1],[18,1]] },
    // 12
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[8,1]] },
    // 13
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[15,1]] },
    // 14
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[30,1]] },
    // 15
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[17,1],[16,1]] },
    // 16
    { hint: "This 7 can not reach its total in the other directions. These lines must run out from it.",
      set: [[23,1]] },
    // 17
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[31,1]] },
    // 18
    { hint: "This 8 can not reach its total in the other directions. These lines must run out from it.",
      set: [[32,2]] },
    // 19
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[34,1],[33,1]] },
    // 20
    { hint: "This 5 can not reach its total in the other directions. These lines must run out from it.",
      set: [[36,1],[37,1],[38,1]] },
    // 21
    { hint: "This 9 can not reach its total in the other directions. These lines must run out from it.",
      set: [[48,2]] },
    // 22
    { hint: "This 6 can not reach its total in the other directions. These lines must run out from it.",
      set: [[54,1],[53,1],[52,1],[51,1],[50,1],[49,1]] },
    // 23
    { hint: "This 4 can not reach its total in the other directions. These lines must run out from it.",
      set: [[57,1],[58,1],[59,1]] },
    // 24
    { hint: "This 1 can not reach its total in the other directions. These lines must run out from it.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
