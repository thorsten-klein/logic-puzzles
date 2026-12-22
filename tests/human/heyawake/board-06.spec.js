// Heyawake, board 06 (size 7, Special rule: each room is shaded point symmetric), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMDAwMDAwMTAxMDEwMjAwMDAwMDAxMDEwMTAyMDAwMDAwMDEwMTAxMDMwNDA0MDQwNTA1MDUwMzA2MDcwNzA1MDUwNTA4MDYwNzA3MDUwNTA1MDgwOTA3MDcwYTBiMGIwOCIsIm4iOiItMSwtMSwtMSwtMSwtMSwtMSwtMSwtMSwtMSwwLC0xLC0xIiwieSI6MX19',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[42,2]] },
    // 2
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[6,2],[13,2]] },
    // 3
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[20,2],[27,2]] },
    // 4
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[34,1]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[41,2]] },
    // 7
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[31,2]] },
    // 8
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[28,2],[35,2]] },
    // 9
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[21,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 12
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[2,2]] },
    // 13
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[23,1]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[16,2]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[30,2]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[29,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[36,2]] },
    // 19
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[0,2]] },
    // 20
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[40,2]] },
    // 21
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[44,1]] },
    // 22
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 24
    { hint: "Shaded cells may not touch by a side.",
      set: [[45,2]] },
    // 25
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[38,1]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[39,2]] },
    // 27
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[25,2]] },
    // 28
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[26,1]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[19,2]] },
    // 30
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[3,2]] },
    // 31
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[48,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[47,2]] },
    // 33
    { hint: "These cells mirror each other in their room and touch. Both shaded would touch, so both stay white.",
      set: [[46,2]] },
    // 34
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[32,2]] },
    // 35
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[18,1]] },
    // 36
    { hint: "Shaded cells may not touch by a side.",
      set: [[11,2]] },
    // 37
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 38
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[4,1]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[5,2]] },
    // 40
    { hint: "Suppose B1 is a shaded cell.\nThen B2 is a white cell, since shaded cells may not touch by a side.\nThen B3 is a shaded cell, since the shading of a room is point symmetric. This cell mirrors a cell through the room centre.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 41
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[15,2]] },
    // 42
    { hint: "Suppose D2 is a shaded cell.\nThen C2 is a white cell, since shaded cells may not touch by a side.\nThen A2 is a white cell, since the shading of a room is point symmetric. This cell mirrors a cell through the room centre.\nThen F2 is a shaded cell, since the shading of a room is point symmetric. This cell mirrors a cell through the room centre.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 43
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[12,2]] },
    // 44
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[9,1]] },
    // 45
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 46
    { hint: "The shading of a room is point symmetric. This cell mirrors a cell through the room centre.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
