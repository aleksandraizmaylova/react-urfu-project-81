import { Action } from "../types/action.type";
import { Form } from "./form.class";
import { PairedTag } from "./paired-tag.class";

export function formFor(template: Record<string, string>, action: Action, callback: (f: Form) => void): string {
    return new PairedTag('form', {'action': action.url ?? '#', method: action.method ?? 'post' }).toString();
}
