const test = require('node:test');
const assert = require('node:assert/strict');
const { _test } = require('../controller/aiController');
const { validateRecommendationInput, parseModelJson, FINAL_PROMPT } = _test;

test('T01 accepts a normal food craving', () => assert.equal(validateRecommendationInput({ userRequest: 'spicy snacks' }).value.userRequest, 'spicy snacks'));
test('T02 accepts a valid numeric budget', () => assert.equal(validateRecommendationInput({ userRequest: 'something filling', budgetINR: '150' }).value.budgetINR, 150));
test('T03 accepts an omitted optional budget', () => assert.equal(validateRecommendationInput({ userRequest: 'light lunch' }).value.budgetINR, null));
test('T04 accepts a dietary preference', () => assert.equal(validateRecommendationInput({ userRequest: 'quick meal', dietaryPreference: 'Vegetarian' }).value.dietaryPreference, 'Vegetarian'));
test('T05 rejects an empty request', () => assert.ok(validateRecommendationInput({ userRequest: '' }).error));
test('T06 rejects a too-short request', () => assert.ok(validateRecommendationInput({ userRequest: 'hi' }).error));
test('T07 rejects a request over 500 characters', () => assert.ok(validateRecommendationInput({ userRequest: 'x'.repeat(501) }).error));
test('T08 rejects a negative budget', () => assert.ok(validateRecommendationInput({ userRequest: 'meal', budgetINR: -1 }).error));
test('T09 parses valid JSON model output', () => assert.equal(parseModelJson('{"message":"Try this","recommendations":[]}').message, 'Try this'));
test('T10 parses fenced JSON and rejects malformed output', () => { assert.deepEqual(parseModelJson('```json\n{"message":"OK","recommendations":[]}\n```').recommendations, []); assert.throws(() => parseModelJson('not json')); });
test('T11 final prompt forbids menu fabrication and defines JSON output', () => { assert.match(FINAL_PROMPT, /Never invent food items/); assert.match(FINAL_PROMPT, /OUTPUT CONTRACT/); });
