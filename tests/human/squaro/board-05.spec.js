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
    { hint: "Suppose H1 is a black dot.\nThen I1, H2 and I2 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at I1: This 1 needs every open corner dot black. So H1 is a white dot.",
      set: [[7,2]] },
    // 24
    { hint: "Suppose H2 is a black dot.\nThen I1 and I2 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at I1: This 1 needs every open corner dot black. So H2 is a white dot.",
      set: [[18,2]] },
    // 25
    { hint: "This 2 needs every open corner dot black.",
      set: [[6,1]] },
    // 26
    { hint: "Suppose B3 is a white dot.\nThen C3, B4 and C4 are black dots, since this 3 needs every open corner dot black.\nNow a rule is broken at A3: This 1 already has 1 black dot. The other corners are white. So B3 is a black dot.",
      set: [[23,1]] },
    // 27
    { hint: "Suppose C3 is a black dot.\nThen D3, C4 and D4 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at K3: This 3 needs every open corner dot black. So C3 is a white dot.",
      set: [[24,2]] },
    // 28
    { hint: "This 3 needs every open corner dot black.",
      set: [[34,1],[35,1]] },
    // 29
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[25,2],[36,2]] },
    // 30
    { hint: "This 2 needs every open corner dot black.",
      set: [[13,1],[14,1]] },
    // 31
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[2,2],[3,2]] },
    // 32
    { hint: "This 3 needs every open corner dot black.",
      set: [[46,1],[47,1]] },
    // 33
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[57,2],[58,2]] },
    // 34
    { hint: "Suppose J3 is a black dot.\nThen I2 and I3 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at G2: This 1 needs every open corner dot black. So J3 is a white dot.",
      set: [[31,2]] },
    // 35
    { hint: "This 1 needs every open corner dot black.",
      set: [[32,1]] },
    // 36
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[42,2],[43,2]] },
    // 37
    { hint: "This 2 needs every open corner dot black.",
      set: [[30,1]] },
    // 38
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[19,2]] },
    // 39
    { hint: "This 1 needs every open corner dot black.",
      set: [[8,1]] },
    // 40
    { hint: "This 1 needs every open corner dot black.",
      set: [[54,1]] },
    // 41
    { hint: "Suppose B7 is a white dot.\nThen C7, B8 and C8 are black dots, since this 3 needs every open corner dot black.\nNow a rule is broken at H6: This 1 already has 1 black dot. The other corners are white. So B7 is a black dot.",
      set: [[67,1]] },
    // 42
    { hint: "Suppose D7 is a black dot.\nThen C7, C8 and D8 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at G6: This 3 needs every open corner dot black. So D7 is a white dot.",
      set: [[69,2]] },
    // 43
    { hint: "This 1 needs every open corner dot black.",
      set: [[68,1]] },
    // 44
    { hint: "This 2 needs every open corner dot black.",
      set: [[59,1],[70,1]] },
    // 45
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[79,2],[80,2]] },
    // 46
    { hint: "This 3 needs every open corner dot black.",
      set: [[78,1]] },
    // 47
    { hint: "Suppose F10 is a white dot.\nThen G10, F11 and G11 are black dots, since this 3 needs every open corner dot black.\nNow a rule is broken at I9: This 1 already has 1 black dot. The other corners are white. So F10 is a black dot.",
      set: [[104,1]] },
    // 48
    { hint: "Suppose H10 is a black dot.\nThen G10, G11 and H11 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at H9: This 3 needs every open corner dot black. So H10 is a white dot.",
      set: [[106,2]] },
    // 49
    { hint: "This 2 needs every open corner dot black.",
      set: [[95,1]] },
    // 50
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[94,2]] },
    // 51
    { hint: "This 3 needs every open corner dot black.",
      set: [[93,1],[105,1]] },
    // 52
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[116,2],[117,2]] },
    // 53
    { hint: "This 3 needs every open corner dot black.",
      set: [[115,1]] },
    // 54
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[103,2],[114,2]] },
    // 55
    { hint: "Suppose F7 is a white dot.\nThen E8 and F8 are black dots, since this 3 needs every open corner dot black.\nNow a rule is broken at I7: This 2 already has 2 black dots. The other corners are white. So F7 is a black dot.",
      set: [[71,1]] },
    // 56
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[60,2]] },
    // 57
    { hint: "This 2 needs every open corner dot black.",
      set: [[49,1],[61,1]] },
    // 58
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[37,2],[48,2]] },
    // 59
    { hint: "This 1 needs every open corner dot black.",
      set: [[26,1]] },
    // 60
    { hint: "Suppose E8 is a black dot.\nThen D9 and E9 are white dots, since this 1 already has 1 black dot. The other corners are white.\nNow a rule is broken at G8: This 1 needs every open corner dot black. So E8 is a white dot.",
      set: [[81,2]] },
    // 61
    { hint: "This 3 needs every open corner dot black.",
      set: [[82,1]] },
    // 62
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[92,2]] },
    // 63
    { hint: "This 1 needs every open corner dot black.",
      set: [[91,1]] },
    // 64
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[90,2]] },
    // 65
    { hint: "This 2 needs every open corner dot black.",
      set: [[89,1]] },
    // 66
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[77,2],[88,2]] },
    // 67
    { hint: "This 3 needs every open corner dot black.",
      set: [[66,1]] },
    // 68
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[55,2],[56,2]] },
    // 69
    { hint: "This 2 needs every open corner dot black.",
      set: [[44,1],[45,1]] },
    // 70
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[33,2]] },
    // 71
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
