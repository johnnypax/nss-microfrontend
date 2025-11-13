System.register([], function () {
  return {
    execute: function () {
      const { registerApplication, start } = window.singleSpa;

      registerApplication({
        name: 'app1',
        app: () => System.import('app1'),
        activeWhen: (loc) => loc.hash.startsWith('#/app1')
      });

      registerApplication({
        name: 'app2',
        app: () => System.import('app2'),
        activeWhen: (loc) => loc.hash.startsWith('#/app2')
      });

      start();
      console.log('✅ Single-Spa root-config avviato correttamente!');
    }
  };
});
