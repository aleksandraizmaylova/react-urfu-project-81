import { Attributes } from '../types/attributes.type';

export class Tag {
    constructor(
        public name: string,
        public attributes: Attributes = {},
    ) {}

    public toString(): string {
        const attributes: string[] = [];
        for (const key of Object.keys(this.attributes)) {
            attributes.push(` ${key}="${this.attributes[key]}"`);
        }
        return `<${this.name}${attributes.join('')}>`;
    }
}
