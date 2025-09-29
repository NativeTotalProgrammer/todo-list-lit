import { css, html, LitElement } from "lit";
import { iconSet } from "../../../icons/icons";

export class TodosSection extends LitElement {
    static get is() {
        return "todos-section"
    };

    static styles = css`
        :host {
            display: block;
            background-color: #eee;
            border-radius: 1.2rem;
            padding: 0.3rem;
        }

        section p {
            display: flex;
            justify-content: center;
            align-items: center;
        }

    `;

    constructor() {
        super();

        console.log(iconSet);
    };

    render() {
        return html`
            <section>
                <p>Clean my Desk ${iconSet.incomplete} ${iconSet.trash}</p>
                <p>Clean my Desk ${iconSet.incomplete} ${iconSet.trash}</p>
                <p>Clean my Desk ${iconSet.incomplete} ${iconSet.trash}</p>
            </section>
        `;
    };
};