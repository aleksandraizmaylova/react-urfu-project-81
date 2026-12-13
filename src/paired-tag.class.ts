import { Tag } from "./tag.class";
import { Attributes } from "../types/attributes.type";

export class PairedTag extends Tag {
    constructor(
        public name: string,
        public attributes: Attributes = {},
        public content: string = '',
    ) {
        super(name, attributes);
    }

    public toString(): string {
        return `${super.toString()}${this.content}</${this.name}>`;
    }
}
