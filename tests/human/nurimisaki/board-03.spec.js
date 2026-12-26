// Nurimisaki, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4wLjAuLi4uLi4uLi41Li4uLi4uLi4uMC4uLi4wLi4wLiJ9fQ',
  steps: [
    // 1
    { hint: "The 5 can only see its white cells in one direction.",
      set: [[15,2],[14,2],[13,2],[12,2]] },
    // 2
    { hint: "No 2×2 block is all white.",
      set: [[7,1]] },
    // 3
    { hint: "A circle has exactly one white neighbour.",
      set: [[0,1]] },
    // 4
    { hint: "A circle has exactly one white neighbour.",
      set: [[10,1],[22,1],[17,1]] },
    // 5
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[1,1]] },
    // 6
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[11,1]] },
    // 7
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[5,1]] },
    // 8
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[3,2]] },
    // 9
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[23,1]] },
    // 10
    { hint: "Suppose C2 is a shaded cell.\nThen C1 is a white cell, since no 2×2 block is all shaded.\nNow C1 has no circle, but it can not get two white neighbours. So C2 is a white cell.",
      set: [[8,2]] },
    // 11
    { hint: "No 2×2 block is all white.",
      set: [[9,1]] },
    // 12
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nThen C6, B5 and D5 are shaded cells, since a circle has exactly one white neighbour.\nNow C1 and E6 can no longer connect. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 14
    { hint: "Suppose B5 is a white cell.\nThen C6 and D5 are shaded cells, since a circle has exactly one white neighbour.\nNow C1 and E6 can no longer connect. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 15
    { hint: "Suppose B4 is a white cell.\nThen A4 is a shaded cell, since no 2×2 block is all white.\nNow B4 has no circle, but it can not get two white neighbours. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 16
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since no 2×2 block is all shaded.\nNow A5 has no circle, but it can not get two white neighbours. So A4 is a white cell.",
      set: [[18,2]] },
    // 17
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[24,2]] },
    // 18
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[30,2]] },
    // 19
    { hint: "A circle has exactly one white neighbour.",
      set: [[32,1]] },
    // 20
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[27,2]] },
    // 21
    { hint: "Suppose D4 is a shaded cell.\nNow C1 and C5 can no longer connect. So D4 is a white cell.",
      set: [[21,2]] },
    // 22
    { hint: "Suppose E5 is a shaded cell.\nThen F5 is a white cell, since no 2×2 block is all shaded.\nNow F5 has no circle, but it can not get two white neighbours. So E5 is a white cell.",
      set: [[28,2]] },
    // 23
    { hint: "No 2×2 block is all white.",
      set: [[33,1]] },
    // 24
    { hint: "A circle has exactly one white neighbour.",
      set: [[35,1]] },
    // 25
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
