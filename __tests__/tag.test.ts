import { expect, test } from 'vitest'
import { Tag } from "../src/tag.class";
import { PairedTag } from "../src/paired-tag.class";

test('test single tag', () => {
    expect(new Tag("br").toString()).toBe('<br>')
})

test('test single tag with attribute', () => {
    expect(new Tag("img", { src: "path/to/image" }).toString()).toBe('<img src="path/to/image">')
})

test('test single tag with two attributes', () => {
    expect(new Tag("input", { type: "submit", value: "Save" }).toString()).toBe('<input type="submit" value="Save">')
})

test('test paired tag', () => {
    expect(new PairedTag("div").toString()).toBe('<div></div>')
})

test('test paired tag with content', () => {
    expect(new PairedTag("label", {}, "Email").toString()).toBe('<label>Email</label>')
})

test('test paired tag with attribute and content', () => {
    expect(new PairedTag("label", { for: "email" }, "Email").toString()).toBe('<label for="email">Email</label>')
})
