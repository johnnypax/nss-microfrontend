window.renderWidget = (containerId) => {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div style="border:2px solid limegreen; padding:10px; border-radius:10px;">
            <h3>Widget MF SECONDO</h3>
            <p>Sono stato caricato dinamicamente dal Runtime Loader</p>
        </div>

        <style>
            h3 {
                color: blue;
            }
        </style>
    `;
}