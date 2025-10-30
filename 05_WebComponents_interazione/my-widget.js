class MyWidget extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        const mes = this.getAttribute("messaggio");
        const col = this.getAttribute("col");

        this.shadowRoot.innerHTML = `
            <style>
                h1 {
                    color: ${col}
                }
            </style>

            <h1>${mes}</h1>
            <button type="button">Cliccami</button>
            `;

        this.shadowRoot.querySelector("button").onclick = () => {
            console.log("Cliccato su " + this.getAttribute("identifier"))
        }
    }
}

customElements.define("my-widget", MyWidget);