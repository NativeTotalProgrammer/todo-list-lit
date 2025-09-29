import { css, html, LitElement } from "lit";

export class InputSection extends LitElement {

    static get is() {
        return "input-section";
    };

    static styles = css`
        :host {
            display: block;
        }

        section.section-todos {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            margin-top: 5rem;
        }
    `;

    constructor() {
        super();
    };

    render() {
        return html`
            <section class="section-todos">
                <h1>Todos</h1>
                <input id="input-todos" placeholder="Type a new task..." />
            </section>
        `;
    };
};