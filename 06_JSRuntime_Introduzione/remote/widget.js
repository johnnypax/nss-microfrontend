window.renderWidget = (containerId) => {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div style="border:2px solid #2196F3; padding:10px; border-radius:10px;">
            <h3>Widget MF</h3>
            <p>Sono stato caricato dinamicamente dal Runtime Loader</p>
        </div>
    `;
}