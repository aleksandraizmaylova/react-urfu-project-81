import { expect, test } from "vitest";
import { HexletCode } from "../src/formFor";

const template = { name: "rob", job: "hexlet", gender: "m" };

test("formFor without action", () => {
  expect(HexletCode.formFor(template, {}, () => {})).toBe('<form method="post" action="#"></form>');
});

test("formFor with action", () => {
  expect(HexletCode.formFor(template, { url: "/users" }, () => {})).toBe(
    '<form method="post" action="/users"></form>',
  );
});

test("formFor with fields generation and as", () => {
  expect(
    HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
    }),
  ).toBe(
    `<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob"><label for="job">Job</label><textarea cols="20" rows="40" name="job">hexlet</textarea></form>`,
  );
});

test("formFor with fields generation and additional attributes", () => {
  expect(
    HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name", { class: "user-input" });
      f.input("job");
    }),
  ).toBe(
    `<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob" class="user-input"><label for="job">Job</label><input name="job" type="text" value="hexlet"></form>`,
  );
});

test("formFor with fields generation and redefinition", () => {
  expect(
    HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    }),
  ).toBe(
    `<form method="post" action="#"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>`,
  );
});

test("formFor with wrong field generation", () => {
  expect(() =>
    HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.input("age");
    }),
  ).toThrow(`Field 'age' does not exist in the template.`);
});

test("formFor with submit", () => {
  expect(
    HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.submit("Wow");
    }),
  ).toBe(
    `<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob"><input type="submit" value="Wow"></form>`,
  );
});

test("formFor with label", () => {
  expect(
    HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name", { labelHtml: { class: "form-label", id: "name-label" }, label: "User" });
      f.submit("Ok");
    }),
  ).toBe(
    `<form method="post" action="#"><label for="name" class="form-label" id="name-label">User</label><input name="name" type="text" value="rob"><input type="submit" value="Ok"></form>`,
  );
});
