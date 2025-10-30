async function loadMicrofrontend(url, globalRenderFn, containerId) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.type = "text/javascript"

        script.onload = () => {
            console.log("Sono riuscito a caricare: " + url);
            const render = window[globalRenderFn];
            if (typeof render === 'function') {
                try {
                    render(containerId);
                    resolve();
                } catch (e) {
                    reject(e);
                }
            } else {
                reject(new Error(`Global function ${globalRenderFn} not found`));
            }
        }

        script.onerror = () => reject(new Error(`Failed to load ${url}`));
        document.head.appendChild(script)
    })
}