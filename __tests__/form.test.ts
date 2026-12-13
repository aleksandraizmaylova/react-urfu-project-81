import { expect, test } from 'vitest'
import { formFor } from "../src/formFor";

test('test formFor without action', () => {
    expect(formFor({ name: 'rob', job: 'hexlet', gender: 'm' }, {}, (f) => {}))
        .toBe('<form action="#" method="post"></form>')
})

test('test formFor with action', () => {
    expect(formFor({ name: 'rob', job: 'hexlet', gender: 'm' }, { url: '/users' }, (f) => {}))
        .toBe('<form action="/users" method="post"></form>')
})
