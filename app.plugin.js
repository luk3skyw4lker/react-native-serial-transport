// Expo config plugin entry point. The plugin itself is written in TypeScript
// (plugin/withSerialPort.ts) and compiled to plugin/build by `npm run build:plugin`.
module.exports = require('./plugin/build/withSerialPort').default;
