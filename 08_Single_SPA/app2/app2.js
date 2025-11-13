System.register([], function () {
  let listener;
  return {
    execute: function () {
      exports('bootstrap', () => Promise.resolve());
      exports('mount', () => {
        const el = document.getElementById('main');
        el.innerHTML = `
          <div style="padding:1em; border:1px solid gray">
            <h2>App2 – Receiver</h2>
            <p id="msg">Nessun messaggio ricevuto</p>
          </div>
        `;
        listener = (e) => {
          console.log('App2 ha ricevuto:', e.detail);
          document.getElementById('msg').textContent = 'Messaggio: ' + e.detail;
        };
        window.addEventListener('app1-message', listener);
        return Promise.resolve();
      });
      exports('unmount', () => {
        window.removeEventListener('app1-message', listener);
        document.getElementById('main').innerHTML = '';
        return Promise.resolve();
      });
    }
  };
});
