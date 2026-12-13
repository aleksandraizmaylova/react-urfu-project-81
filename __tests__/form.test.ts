import { expect, test } from 'vitest'
import { formFor } from "../src/formFor";

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

test('test formFor without action', () => {
    expect(formFor(template, {}, (f) => {}))
        .toBe('<form action="#" method="post"></form>')
})

test('test formFor with action', () => {
    expect(formFor(template, { url: '/users' }, (f) => {}))
        .toBe('<form action="/users" method="post"></form>')
})


test('test formFor with fields generation and as', () => {
    expect(formFor(template, { method: 'post' }, (f) => {
        f.input('name');
        f.input('job', { as: 'textarea' });
    })).toBe(`<form action="#" method="post">
<input name="name" type="text" value="rob">
<textarea cols="20" rows="40" name="job">hexlet</textarea>
</form>`)
})

test('test formFor with fields generation and additional attributes', () => {
    expect(formFor(template, { method: 'post' }, (f) => {
        f.input('name', {class: 'user-input'});
        f.input('job');
    })).toBe(`<form action="#" method="post">
<input name="name" type="text" value="rob" class="user-input">
<input name="job" type="text" value="hexlet">
</form>`)
})

test('test formFor with fields generation and redefinition', () => {
    expect(formFor(template, { method: 'post' }, (f) => {
        f.input('job', { as: 'textarea', rows: 50, cols: 50});
    })).toBe(`<form action="#" method="post">
<textarea cols="50" rows="50" name="job">hexlet</textarea>
</form>`)
})

test('test formFor with wrong field generation', () => {
    expect(() => formFor(template, { method: 'post' }, (f) => {
        f.input('name');
        f.input('job', { as: 'textarea' });
        f.input('age');
    })).toThrow(`Field 'age' does not exist in the template.`);
})

