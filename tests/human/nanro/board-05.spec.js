// Nanro, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIwMjA0MDQwNDA0MDQwMTA2MDYwNTA0MDQwMTA2MDYwNTAzMDAwNzA3MDMwMzAzMDAwNzA3MDMwMzAzMDAwNzA3MDcwNzAwMDAiLCJuIjoiMDAyMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDQyMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every room needs at least one number.",
      set: [[0,1]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[9,2]] },
    // 3
    { hint: "This room already has its 1 numbered cells.",
      set: [[7,2],[8,2],[14,2]] },
    // 4
    { hint: "Suppose D1 is a numbered cell.\nThen B1, E1, F1, E2 and F2 are empty cells, since the room at C1 already has its 2 numbered cells.\nNow A1 and C1 can no longer connect. So D1 is an empty cell.",
      set: [[3,2]] },
    // 5
    { hint: "Suppose B1 is an empty cell.\nNow A1 and C1 can no longer connect. So B1 is a numbered cell.",
      set: [[1,1]] },
    // 6
    { hint: "This room already has its 2 numbered cells.",
      set: [[4,2],[5,2],[10,2],[11,2]] },
    // 7
    { hint: "Suppose A2 is an empty cell.\nNow A1 and B3 can no longer connect. So A2 is a numbered cell.",
      set: [[6,1]] },
    // 8
    { hint: "Suppose A3 is an empty cell.\nNow A1 and A2 touch across a room border and have the same number. So A3 is a numbered cell.",
      set: [[12,1]] },
    // 9
    { hint: "Suppose C4 is a numbered cell.\nThen E3, D4, E4, D5 and E5 are empty cells, since the room at C5 already has its 2 numbered cells.\nNow A1 and D3 can no longer connect. So C4 is an empty cell.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose D4 is a numbered cell.\nThen E3, E4, D5 and E5 are empty cells, since the room at C5 already has its 2 numbered cells.\nNow A1 and D3 can no longer connect. So D4 is an empty cell.",
      set: [[21,2]] },
    // 11
    { hint: "Suppose E3 is an empty cell.\nNow A1 and D3 can no longer connect. So E3 is a numbered cell.",
      set: [[16,1]] },
    // 12
    { hint: "This room already has its 2 numbered cells.",
      set: [[22,2],[27,2],[28,2]] },
    // 13
    { hint: "Suppose F3 is an empty cell.\nNow A1 and D3 can no longer connect. So F3 is a numbered cell.",
      set: [[17,1]] },
    // 14
    { hint: "Suppose F4 is an empty cell.\nNow A1 and D3 can no longer connect. So F4 is a numbered cell.",
      set: [[23,1]] },
    // 15
    { hint: "Suppose F5 is an empty cell.\nNow A1 and D3 can no longer connect. So F5 is a numbered cell.",
      set: [[29,1]] },
    // 16
    { hint: "Suppose C6 is an empty cell.\nNow A1 and D3 can no longer connect. So C6 is a numbered cell.",
      set: [[32,1]] },
    // 17
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[31,2]] },
    // 18
    { hint: "Suppose D6 is an empty cell.\nNow A1 and D3 can no longer connect. So D6 is a numbered cell.",
      set: [[33,1]] },
    // 19
    { hint: "Suppose E6 is an empty cell.\nNow A1 and D3 can no longer connect. So E6 is a numbered cell.",
      set: [[34,1]] },
    // 20
    { hint: "Suppose F6 is an empty cell.\nNow D6 and E6 touch across a room border and have the same number. So F6 is a numbered cell.",
      set: [[35,1]] },
    // 21
    { hint: "Suppose A4 is a numbered cell.\nThen B4, A5 and A6 are empty cells, since the room at B5 already has its 4 numbered cells.\nNow A1 and D3 can no longer connect. So A4 is an empty cell.",
      set: [[18,2]] },
    // 22
    { hint: "Suppose B4 is an empty cell.\nNow A1 and D3 can no longer connect. So B4 is a numbered cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
