const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'widget_kpi_angular',
  exposes: {
    './KpiWidget': './src/app/kpi-widget/kpi-widget.component.ts',
  },
  shared: {
    // auto-sharing di Angular gestito dal plugin
  },
});
