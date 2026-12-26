// Kuromasu, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjEwLCJnIjoiMDAwMDQwMDAwMDkwMGYwMDAwODAwMDBhMDAwNjAwMDAwMDBhMDAwNmcwMDAwMDBjMDA4MDAwMDYwMDAyMDAwYTAwMDAwMDAwMDAwMDBkMDAwMDBhMDAwMDAwMDAwMDAwMDYwMyJ9fQ',
  steps: [
    // 1
    { hint: "This 15 can not see enough cells in the other directions. These cells must be white.",
      set: [[33,2],[43,2],[53,2]] },
    // 2
    { hint: "This 15 can not see enough cells in the other directions. These cells must be white.",
      set: [[14,2],[15,2]] },
    // 3
    { hint: "This 16 can not see enough cells in the other directions. These cells must be white.",
      set: [[30,2]] },
    // 4
    { hint: "This 16 can not see enough cells in the other directions. These cells must be white.",
      set: [[60,2]] },
    // 5
    { hint: "This 16 can not see enough cells in the other directions. These cells must be white.",
      set: [[41,2],[42,2],[44,2],[45,2],[46,2]] },
    // 6
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[67,2]] },
    // 7
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[76,2]] },
    // 8
    { hint: "Suppose J5 is a white cell.\nNow the 2 at J6 sees too many cells. So J5 is a shaded cell.",
      set: [[49,1]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[48,2]] },
    // 10
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[38,2],[37,2]] },
    // 11
    { hint: "This 16 can not see enough cells in the other directions. These cells must be white.",
      set: [[20,2]] },
    // 12
    { hint: "This 16 can not see enough cells in the other directions. These cells must be white.",
      set: [[70,2]] },
    // 13
    { hint: "Suppose J3 is a shaded cell.\nThen G4 and E4 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow the 6 at J4 sees too many cells. So J3 is a white cell.",
      set: [[29,2]] },
    // 14
    { hint: "Suppose D8 is a shaded cell.\nThen C2 and B2 are white cells, since this 15 can not see enough cells in the other directions. These cells must be white.\nNow the 9 at A2 sees too many cells. So D8 is a white cell.",
      set: [[73,2]] },
    // 15
    { hint: "Suppose H2 is a shaded cell.\nThen C2 and B2 are white cells, since this 15 can not see enough cells in the other directions. These cells must be white.\nNow the 9 at A2 sees too many cells. So H2 is a white cell.",
      set: [[17,2]] },
    // 16
    { hint: "This 12 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[7,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[6,2]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 19
    { hint: "This 12 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[57,1]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[56,2]] },
    // 21
    { hint: "Shaded cells may not touch by a side.",
      set: [[58,2]] },
    // 22
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[69,1]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[68,2]] },
    // 24
    { hint: "Shaded cells may not touch by a side.",
      set: [[79,2]] },
    // 25
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[87,2]] },
    // 26
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[75,2],[74,2],[72,2],[71,2]] },
    // 27
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[78,2]] },
    // 28
    { hint: "Suppose I3 is a white cell.\nNow the 8 at I2 sees too many cells. So I3 is a shaded cell.",
      set: [[28,1]] },
    // 29
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[16,2]] },
    // 30
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[26,2],[25,2]] },
    // 31
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[24,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[34,2]] },
    // 33
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[5,1]] },
    // 34
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[3,2],[2,2]] },
    // 35
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[1,1]] },
    // 36
    { hint: "Shaded cells may not touch by a side.",
      set: [[0,2]] },
    // 37
    { hint: "Shaded cells may not touch by a side.",
      set: [[11,2]] },
    // 38
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[80,1]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[81,2]] },
    // 40
    { hint: "Shaded cells may not touch by a side.",
      set: [[90,2]] },
    // 41
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[12,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 43
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[19,2]] },
    // 44
    { hint: "This 15 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[93,1]] },
    // 45
    { hint: "Shaded cells may not touch by a side.",
      set: [[92,2]] },
    // 46
    { hint: "Shaded cells may not touch by a side.",
      set: [[94,2]] },
    // 47
    { hint: "This 10 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[21,1]] },
    // 48
    { hint: "Shaded cells may not touch by a side.",
      set: [[31,2]] },
    // 49
    { hint: "This 8 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[51,1]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[52,2]] },
    // 51
    { hint: "Shaded cells may not touch by a side.",
      set: [[61,2]] },
    // 52
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[65,1]] },
    // 53
    { hint: "Shaded cells may not touch by a side.",
      set: [[64,2]] },
    // 54
    { hint: "Shaded cells may not touch by a side.",
      set: [[66,2]] },
    // 55
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[54,1]] },
    // 56
    { hint: "This 10 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[62,1]] },
    // 57
    { hint: "Suppose G4 is a white cell.\nNow the 10 at F4 sees too many cells. So G4 is a shaded cell.",
      set: [[36,1]] },
    // 58
    { hint: "This 10 can not see enough cells in the other directions. These cells must be white.",
      set: [[32,2]] },
    // 59
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[9,2]] },
    // 60
    { hint: "Suppose C9 is a white cell.\nNow the 10 at D9 sees too many cells. So C9 is a shaded cell.",
      set: [[82,1]] },
    // 61
    { hint: "This 10 can not see enough cells in the other directions. These cells must be white.",
      set: [[84,2]] },
    // 62
    { hint: "This 10 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[85,1]] },
    // 63
    { hint: "Shaded cells may not touch by a side.",
      set: [[86,2]] },
    // 64
    { hint: "Shaded cells may not touch by a side.",
      set: [[95,2]] },
    // 65
    { hint: "Suppose B10 is a shaded cell.\nNow A1 and A10 can no longer connect. So B10 is a white cell.",
      set: [[91,2]] },
    // 66
    { hint: "Suppose G10 is a white cell.\nNow the 6 at H10 sees too many cells. So G10 is a shaded cell.",
      set: [[96,1]] },
    // 67
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[98,2]] },
    // 68
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[89,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
