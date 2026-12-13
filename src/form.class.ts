import { Action } from "../types/action.type";
import { Tag } from "./tag.class";
import { Attributes } from "../types/attributes.type";
import { PairedTag } from "./paired-tag.class";

const DEFAULT_INPUT_ATTRIBUTES: Attributes = {
  type: "text",
};
const DEFAULT_TEXTAREA_ATTRIBUTES: Attributes = {
  cols: "20",
  rows: "40",
};

export class Form {
  private tags: Tag[] = [];
  constructor(
    private template: Record<string, string>,
    private action: Action,
  ) {}

  input(name: string, attributes: Attributes = {}): void {
    if (attributes && attributes.hasOwnProperty("as")) {
      this.as(name, attributes);
      return;
    }
    if (!this.template.hasOwnProperty(name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { label, labelHtml, ...restAttributes } = attributes;
    this.label(name, label, labelHtml);
    this.tags.push(
      new Tag("input", {
        name: name,
        ...DEFAULT_INPUT_ATTRIBUTES,
        value: this.template[name],
        ...restAttributes,
      }),
    );
  }

  textarea(name: string, attributes: Attributes = {}): void {
    if (attributes && attributes.hasOwnProperty("as")) {
      this.as(name, attributes);
      return;
    }
    if (!this.template.hasOwnProperty(name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { label, labelHtml, ...restAttributes } = attributes;
    this.label(name, label, labelHtml);
    this.tags.push(
      new PairedTag(
        "textarea",
        { ...DEFAULT_TEXTAREA_ATTRIBUTES, name: name, ...restAttributes },
        this.template[name],
      ),
    );
  }

  submit(text: string = "Save"): void {
    this.tags.push(new Tag("input", { type: "submit", value: text }));
  }

  toString(): string {
    const tags = this.tags.length ? `${this.tags.join("")}` : "";
    return `<form method="${this.action.method ?? "post"}" action="${this.action.url ?? "#"}">${tags}</form>`;
  }

  private label(name: string, label?: string, labelHtml: Attributes = {}): void {
    this.tags.push(
      new PairedTag(
        "label",
        { for: name, ...labelHtml },
        label ?? `${name.charAt(0).toUpperCase()}${name.slice(1)}`,
      ),
    );
  }

  private as(name: string, attributes: Attributes): void {
    const { as, ...clearAttributes } = attributes;
    switch (as) {
      case "textarea":
        this.textarea(name, clearAttributes);
        break;
      default:
        throw new Error(`Unknown as: ${as}`);
    }
  }
}
