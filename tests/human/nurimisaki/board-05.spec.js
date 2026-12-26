// Nurimisaki, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uMy4uLjAwLi4uLi4uLi4yLi4uLi4uLi4uMi4uLi4uLi4yLi4wLi4uLi4uLi4uLi4iLCJwcmVzZXQiOiIxMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDIwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A circle has exactly one white neighbour.",
      set: [[27,1],[33,1]] },
    // 2
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[48,1]] },
    // 3
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[40,2]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nThen C4 and B3 are shaded cells, since a circle has exactly one white neighbour.\nNow the 2 at C3 can not see exactly 2 white cells. So C2 is a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "The 3 can only see its white cells in one direction.",
      set: [[3,2],[4,2]] },
    // 6
    { hint: "A circle has exactly one white neighbour.",
      set: [[1,1]] },
    // 7
    { hint: "The 3 sees exactly 3 white cells, so its line stops here.",
      set: [[5,1]] },
    // 8
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[13,2]] },
    // 9
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[11,2]] },
    // 10
    { hint: "No 2×2 block is all white.",
      set: [[10,1]] },
    // 11
    { hint: "Suppose E4 is a shaded cell.\nNow C1 and A2 can no longer connect. So E4 is a white cell.",
      set: [[25,2]] },
    // 12
    { hint: "A circle has exactly one white neighbour.",
      set: [[19,1]] },
    // 13
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[20,1]] },
    // 14
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[12,2]] },
    // 15
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[24,1]] },
    // 16
    { hint: "Suppose E3 is a shaded cell.\nNow C1 and A2 can no longer connect. So E3 is a white cell.",
      set: [[18,2]] },
    // 17
    { hint: "Suppose E5 is a shaded cell.\nNow C1 and A2 can no longer connect. So E5 is a white cell.",
      set: [[32,2]] },
    // 18
    { hint: "Suppose B6 is a white cell.\nThen C5, C7 and D6 are shaded cells, since a circle has exactly one white neighbour.\nNow C1 and A2 can no longer connect. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 19
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[28,2],[42,2]] },
    // 20
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[43,2]] },
    // 21
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[44,2]] },
    // 22
    { hint: "A circle has exactly one white neighbour.",
      set: [[30,1],[38,1]] },
    // 23
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[31,1]] },
    // 24
    { hint: "No 2×2 block is all shaded.",
      set: [[23,2]] },
    // 25
    { hint: "A circle has exactly one white neighbour.",
      set: [[15,1]] },
    // 26
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[8,1]] },
    // 27
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[14,2]] },
    // 28
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[21,2]] },
    // 29
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[22,2]] },
    // 30
    { hint: "No 2×2 block is all white.",
      set: [[29,1]] },
    // 31
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[39,2]] },
    // 32
    { hint: "Suppose D7 is a shaded cell.\nNow C1 and A2 can no longer connect. So D7 is a white cell.",
      set: [[45,2]] },
    // 33
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[46,2]] },
    // 34
    { hint: "No 2×2 block is all white.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
