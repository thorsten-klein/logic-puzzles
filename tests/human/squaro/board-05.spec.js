// SquarO, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('squaro', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIwLjIuMS4yMTEwLi4yLi4yLjExMTMzMTEuMDAuMjEzLjMuMS4xMi4xMi4yLi4yLjEwLjIuMTIzLi4xMTIzMzEuMy4wLjMyMjIuMTIuMS4uLi4uMTEuMy4yMjIwLjAuMjMxLjAyIn19',
  steps: [
    // 1
    { hint: "A 0 means all four corner dots are white.",
      set: [[0,2],[1,2],[11,2],[12,2]] },
    // 2
    { hint: "A 0 means all four corner dots are white.",
      set: [[9,2],[10,2],[20,2],[21,2]] },
    // 3
    { hint: "A 0 means all four corner dots are white.",
      set: [[27,2],[28,2],[38,2],[39,2]] },
    // 4
    { hint: "This 2 needs every open corner dot black.",
      set: [[16,1],[17,1]] },
    // 5
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[4,2],[5,2],[15,2]] },
    // 6
    { hint: "A 0 means all four corner dots are white.",
      set: [[29,2],[40,2]] },
    // 7
    { hint: "A 0 means all four corner dots are white.",
      set: [[52,2],[53,2],[63,2],[64,2]] },
    // 8
    { hint: "This 2 needs every open corner dot black.",
      set: [[41,1],[51,1]] },
    // 9
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[50,2]] },
    // 10
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[62,2]] },
    // 11
    { hint: "A 0 means all four corner dots are white.",
      set: [[72,2],[73,2],[83,2],[84,2]] },
    // 12
    { hint: "This 1 needs every open corner dot black.",
      set: [[74,1]] },
    // 13
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[75,2]] },
    // 14
    { hint: "This 2 needs every open corner dot black.",
      set: [[65,1],[76,1]] },
    // 15
    { hint: "This 3 needs every open corner dot black.",
      set: [[85,1],[86,1]] },
    // 16
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[87,2]] },
    // 17
    { hint: "A 0 means all four corner dots are white.",
      set: [[99,2],[100,2],[110,2],[111,2]] },
    // 18
    { hint: "A 0 means all four corner dots are white.",
      set: [[101,2],[102,2],[112,2],[113,2]] },
    // 19
    { hint: "A 0 means all four corner dots are white.",
      set: [[107,2],[108,2],[118,2],[119,2]] },
    // 20
    { hint: "This 2 needs every open corner dot black.",
      set: [[96,1],[97,1]] },
    // 21
    { hint: "This 2 needs every open corner dot black.",
      set: [[109,1],[120,1]] },
    // 22
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[98,2]] },
    // 23
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[24,2]] },
    // 24
    { hint: "This 3 needs every open corner dot black.",
      set: [[23,1],[34,1],[35,1]] },
    // 25
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[25,2],[36,2]] },
    // 26
    { hint: "This 2 needs every open corner dot black.",
      set: [[13,1],[14,1]] },
    // 27
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[2,2],[3,2]] },
    // 28
    { hint: "This 3 needs every open corner dot black.",
      set: [[46,1],[47,1]] },
    // 29
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[57,2],[58,2]] },
    // 30
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[79,2]] },
    // 31
    { hint: "This 3 needs every open corner dot black.",
      set: [[67,1],[68,1],[78,1]] },
    // 32
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[69,2]] },
    // 33
    { hint: "This 2 needs every open corner dot black.",
      set: [[59,1],[70,1]] },
    // 34
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[80,2]] },
    // 35
    { hint: "A white dot here leads to a dead end, so it needs a black dot.",
      set: [[115,1]] },
    // 36
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[7,2]] },
    // 37
    { hint: "A white dot here leads to a dead end, so it needs a black dot.",
      set: [[6,1]] },
    // 38
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[18,2]] },
    // 39
    { hint: "A white dot here leads to a dead end, so it needs a black dot.",
      set: [[30,1]] },
    // 40
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[19,2]] },
    // 41
    { hint: "This 1 needs every open corner dot black.",
      set: [[8,1]] },
    // 42
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[31,2]] },
    // 43
    { hint: "This 1 needs every open corner dot black.",
      set: [[32,1]] },
    // 44
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[42,2]] },
    // 45
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[43,2]] },
    // 46
    { hint: "This 1 needs every open corner dot black.",
      set: [[54,1]] },
    // 47
    { hint: "A white dot here leads to a dead end, so it needs a black dot.",
      set: [[104,1]] },
    // 48
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[103,2],[114,2]] },
    // 49
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[81,2]] },
    // 50
    { hint: "This 3 needs every open corner dot black.",
      set: [[71,1],[82,1]] },
    // 51
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[60,2]] },
    // 52
    { hint: "This 2 needs every open corner dot black.",
      set: [[49,1],[61,1]] },
    // 53
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[37,2],[48,2]] },
    // 54
    { hint: "This 1 needs every open corner dot black.",
      set: [[26,1]] },
    // 55
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[94,2]] },
    // 56
    { hint: "This 1 needs every open corner dot black.",
      set: [[95,1]] },
    // 57
    { hint: "This 3 needs every open corner dot black.",
      set: [[93,1],[105,1]] },
    // 58
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[92,2]] },
    // 59
    { hint: "This 1 needs every open corner dot black.",
      set: [[91,1]] },
    // 60
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[90,2]] },
    // 61
    { hint: "This 2 needs every open corner dot black.",
      set: [[89,1]] },
    // 62
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[77,2],[88,2]] },
    // 63
    { hint: "This 3 needs every open corner dot black.",
      set: [[66,1]] },
    // 64
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[55,2],[56,2]] },
    // 65
    { hint: "This 2 needs every open corner dot black.",
      set: [[44,1],[45,1]] },
    // 66
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[33,2]] },
    // 67
    { hint: "This 3 needs every open corner dot black.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
