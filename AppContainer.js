import { css, html, LitElement } from "lit";
import "./components/Input/input-section";
import "./components/Todos/todos-section";

export class AppContainer extends LitElement {
    static get is() {
        return "app-container";
    };

    static styles = css`
        :host {
            display: block;
        }

        div.todos-container {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 0.7rem;
        }
    `;

    static properties = {
        userName: { type: String }
    };
    
    constructor() {
        super();
    };

    render() {
        return html `
            <div class="todos-container">
                <input-section></input-section>
                <todos-section></todos-section>
            </div>
        `;
    };
};