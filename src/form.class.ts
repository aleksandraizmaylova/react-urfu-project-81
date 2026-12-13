import { Action } from "../types/action.type";
import { Tag } from "./tag.class";
import { Attributes } from "../types/attributes.type";
import {PairedTag} from "./paired-tag.class";

const DEFAULT_INPUT_ATTRIBUTES: Attributes = {
    type: 'text',
};
const DEFAULT_TEXTAREA_ATTRIBUTES: Attributes = {
    cols: '20',
    rows: '40',
}

export class Form {
    private tags: Tag[] = [];
    constructor(
        private template: Record<string, string>,
        private action: Action
    ) { }

    input(name: string, attributes?: Attributes): void {
        this.label(name);
        if (attributes && attributes.hasOwnProperty('as')) {
            this.as(name, attributes);
            return;
        }
        if (!this.template.hasOwnProperty(name)) {
            throw new Error(`Field '${name}' does not exist in the template.`)
        }

        this.tags.push(new Tag('input', {'name': name, ...DEFAULT_INPUT_ATTRIBUTES, value: this.template[name], ...attributes}));
    }

    textarea(name: string, attributes?: Attributes): void {
        if (attributes && attributes.hasOwnProperty('as')) {
            this.as(name, attributes);
            return;
        }
        if (!this.template.hasOwnProperty(name)) {
            throw new Error(`Field '${name}' does not exist in the template.`)
        }

        this.tags.push(new PairedTag('textarea', {...DEFAULT_TEXTAREA_ATTRIBUTES, 'name': name, ...attributes}, this.template[name]));
    }

    submit(text: string = 'Save'): void {
        this.tags.push(new Tag('input', {type: 'submit', value: text}));
    }

    toString(): string {
        const tags = this.tags.length ? `\n${this.tags.join('\n')}\n` : '';
        return `<form action="${this.action.url ?? '#'}" method="${this.action.method ?? 'post'}">${tags}</form>`
    }

    private label(name: string) {
        this.tags.push(new PairedTag('label', {for: name}, `${name.charAt(0).toUpperCase()}${name.slice(1)}` ));
    }

    private as(name: string, attributes: Attributes): void{
        const { as, ...clearAttributes } = attributes;
        switch (as) {
            case 'textarea':
                this.textarea(name, clearAttributes);
                break;
            default:
                throw new Error(`Unknown as: ${as}`);
        }
    }
}
