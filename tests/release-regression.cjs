const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const src = fs.readFileSync('module.php','utf8');
const start = src.indexOf('    const commonNonFactLabels =');
const end = src.indexOf('    const findDomCandidates =',start);
assert.ok(start >= 0 && end > start);
const context = {knownLabels: new Set(['birth','death','marriage'])};
const isCandidate = vm.runInNewContext(src.slice(start,end)+'\nisDomCandidateLabel',context);
const tile = (marked) => ({closest: () => marked ? {classList:{contains: x=>x==='potts-responsive-fact-start'},hasAttribute:()=>false} : null});
test('recognise custom dated Potts Modern title tiles', () => {
  assert.equal(isCandidate('photo',tile(true)),true);
  assert.equal(isCandidate('family photo',tile(true)),true);
});
test('do not treat metadata, non-facts or arbitrary labels as life events', () => {
  assert.equal(isCandidate('_fsftid',tile(true)),false);
  assert.equal(isCandidate('notes',tile(true)),false);
  assert.equal(isCandidate('photo',tile(false)),false);
  assert.equal(isCandidate('change date 2026',tile(false)),false);
  assert.equal(isCandidate('birth',tile(false)),true);
});
const monthStart = src.indexOf('    const monthMap =');
const monthEnd = src.indexOf('    const normalise =',monthStart);
const parseStart = src.indexOf('    const parseDateText =');
const parseEnd = src.indexOf('    const dateNear =',parseStart);
const ageStart = src.indexOf('    const daysInMonth =');
const ageEnd = src.indexOf('    const findLabelCandidates =',ageStart);
const age = vm.runInNewContext(src.slice(monthStart,monthEnd)+src.slice(parseStart,parseEnd)+src.slice(ageStart,ageEnd)+'\n({parseDateText,displayAge})',{config:{agePrecision:'simple'}});
test('exact and approximate ages retain appropriate wording', () => {
  assert.equal(age.displayAge(age.parseDateText('14 Feb 1966'),age.parseDateText('14 Feb 2026')),'60 years');
  assert.equal(age.displayAge(age.parseDateText('1966'),age.parseDateText('2026')),'about 60 years');
});
