import assert from 'node:assert/strict'
import test from 'node:test'
import { fingering, strumNotes } from './tool.js'

test('new seventh voicings have all chord tones in every chromatic key', () => {
  const roots = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B']
  for (const [rootIndex, root] of roots.entries()) {
    for (const [quality, intervals] of [['Major 7', [0,4,7,11]], ['Minor 7', [0,3,7,10]]]) {
      for (const shape of ['Lowest position', 'A shape','E shape']) {
        const actual = new Set(strumNotes(fingering(root, quality, shape)).map(midi => (midi - rootIndex + 120) % 12))
        assert.deepEqual([...actual].sort((a,b) => a-b), intervals, root + ' ' + quality + ' ' + shape)
      }
    }
  }
})

test('audition omits muted strings and reverses the order for upstrokes', () => {
  const down = strumNotes(fingering('D','Major','Lowest position'))
  assert.deepEqual(down,[50,57,62,66])
  assert.deepEqual(strumNotes(fingering('D','Major','Lowest position'),'Up'),[66,62,57,50])
})
