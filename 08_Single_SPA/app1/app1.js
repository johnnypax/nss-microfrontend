System.register([], function () {
  return {
    execute: function () {
      exports('bootstrap', () => Promise.resolve());
      exports('mount', () => {
        const el = document.getElementById('main');
        el.innerHTML = `
          <div style="padding:1em; border:1px solid gray">
            <h2>App1 – Sender</h2>
            <input id="text" placeholder="Scrivi messaggio">
            <button id="send">Invia a App2</button>
          </div>
        `;
        document.getElementById('send').onclick = () => {
          const msg = document.getElementById('text').value || 'Ciao da App1!';
          console.log('App1 invia:', msg);
          window.dispatchEvent(new CustomEvent('app1-message', { detail: msg }));
        };
        return Promise.resolve();
      });
      exports('unmount', () => {
        document.getElementById('main').innerHTML = '';
        return Promise.resolve();
      });
    }
  };
});
