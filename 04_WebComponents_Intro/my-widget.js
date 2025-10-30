class MyWidget extends HTMLElement {
    constructor() {
        super();

        setTimeout(() => {
            this.attachShadow({ mode: "open" });

            this.shadowRoot.innerHTML = `
            <style>
                h1 {
                    color: blue
                }
            </style>

            <h1>Sono il Custom Component</h1>
            `;
        }, 500);


    }
}

customElements.define("my-widget", MyWidget);