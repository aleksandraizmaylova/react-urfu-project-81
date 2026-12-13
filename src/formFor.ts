import { Action } from "../types/action.type";
import { Form } from "./form.class";

export class HexletCode {
  public static formFor(
      template: Record<string, string>,
      action: Action,
      callback: (f: Form) => void,
  ): string {
    const form = new Form(template, action);
    callback(form);
    return form.toString();
  }
}
