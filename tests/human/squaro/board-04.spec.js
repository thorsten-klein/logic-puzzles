// SquarO, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('squaro', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMC4xMjEwMjMzMS4yMjExLjQuLjMyMTEuLjMzMTIyLi40NDMyMDEuMi4uLi4uMi4uMC4wLjEyMi4xMDEuMS4wMTIyMTIyLi4uMjIyMjIzNDQyIn19',
  steps: [
    // 1
    { hint: "A 0 means all four corner dots are white.",
      set: [[0,2],[1,2],[10,2],[11,2]] },
    // 2
    { hint: "A 0 means all four corner dots are white.",
      set: [[5,2],[6,2],[15,2],[16,2]] },
    // 3
    { hint: "This 2 needs every open corner dot black.",
      set: [[7,1],[17,1]] },
    // 4
    { hint: "This 4 needs every open corner dot black.",
      set: [[18,1],[27,1],[28,1]] },
    // 5
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[8,2]] },
    // 6
    { hint: "This 3 needs every open corner dot black.",
      set: [[9,1],[19,1]] },
    // 7
    { hint: "This 4 needs every open corner dot black.",
      set: [[35,1],[36,1],[45,1],[46,1]] },
    // 8
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[24,2],[25,2],[34,2]] },
    // 9
    { hint: "This 1 needs every open corner dot black.",
      set: [[14,1]] },
    // 10
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[4,2]] },
    // 11
    { hint: "This 1 needs every open corner dot black.",
      set: [[26,1]] },
    // 12
    { hint: "This 4 needs every open corner dot black.",
      set: [[37,1],[47,1]] },
    // 13
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[38,2]] },
    // 14
    { hint: "This 3 needs every open corner dot black.",
      set: [[29,1],[39,1]] },
    // 15
    { hint: "This 3 needs every open corner dot black.",
      set: [[48,1]] },
    // 16
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[49,2]] },
    // 17
    { hint: "A 0 means all four corner dots are white.",
      set: [[40,2],[41,2],[50,2],[51,2]] },
    // 18
    { hint: "This 2 needs every open corner dot black.",
      set: [[60,1],[61,1]] },
    // 19
    { hint: "A 0 means all four corner dots are white.",
      set: [[53,2],[54,2],[63,2],[64,2]] },
    // 20
    { hint: "This 2 needs every open corner dot black.",
      set: [[43,1],[44,1]] },
    // 21
    { hint: "A 0 means all four corner dots are white.",
      set: [[55,2],[56,2],[65,2],[66,2]] },
    // 22
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[70,2],[71,2]] },
    // 23
    { hint: "A 0 means all four corner dots are white.",
      set: [[73,2],[74,2]] },
    // 24
    { hint: "This 1 needs every open corner dot black.",
      set: [[75,1]] },
    // 25
    { hint: "A 0 means all four corner dots are white.",
      set: [[68,2],[69,2],[78,2],[79,2]] },
    // 26
    { hint: "This 2 needs every open corner dot black.",
      set: [[58,1],[59,1]] },
    // 27
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[57,2],[67,2]] },
    // 28
    { hint: "This 4 needs every open corner dot black.",
      set: [[86,1],[87,1],[96,1],[97,1]] },
    // 29
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[76,2],[85,2]] },
    // 30
    { hint: "This 1 needs every open corner dot black.",
      set: [[77,1]] },
    // 31
    { hint: "This 2 needs every open corner dot black.",
      set: [[84,1]] },
    // 32
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[83,2]] },
    // 33
    { hint: "This 2 needs every open corner dot black.",
      set: [[72,1],[82,1]] },
    // 34
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[62,2]] },
    // 35
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[81,2]] },
    // 36
    { hint: "This 1 needs every open corner dot black.",
      set: [[80,1]] },
    // 37
    { hint: "This 3 needs every open corner dot black.",
      set: [[95,1]] },
    // 38
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[94,2]] },
    // 39
    { hint: "This 2 needs every open corner dot black.",
      set: [[93,1]] },
    // 40
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[92,2]] },
    // 41
    { hint: "This 2 needs every open corner dot black.",
      set: [[91,1]] },
    // 42
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[90,2]] },
    // 43
    { hint: "This 4 needs every open corner dot black.",
      set: [[88,1],[98,1]] },
    // 44
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[89,2],[99,2]] },
    // 45
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[2,2]] },
    // 46
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[12,2]] },
    // 47
    { hint: "A white dot here leads to a dead end, so it needs a black dot.",
      set: [[22,1]] },
    // 48
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[32,2]] },
    // 49
    { hint: "This 3 needs every open corner dot black.",
      set: [[21,1],[31,1]] },
    // 50
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[20,2]] },
    // 51
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[30,2]] },
    // 52
    { hint: "This 2 needs every open corner dot black.",
      set: [[42,1]] },
    // 53
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[33,2]] },
    // 54
    { hint: "This 2 needs every open corner dot black.",
      set: [[23,1]] },
    // 55
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[13,2]] },
    // 56
    { hint: "This 1 needs every open corner dot black.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
