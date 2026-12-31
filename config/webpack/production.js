process.env.NODE_ENV = process.env.NODE_ENV || 'production'

// Deploys share node_modules, so a failed install can leave the old plugin in place.
const webpackerRequire = require('module').createRequire(require.resolve('@rails/webpacker'))
const compression = webpackerRequire('compression-webpack-plugin/package.json')
const { resolutions } = require('../../package.json')
if (compression.version !== resolutions['@rails/webpacker/compression-webpack-plugin']) {
  throw new Error('Unexpected compression-webpack-plugin version. Run yarn install --frozen-lockfile before building.')
}

const environment = require('./environment')

// In compression-webpack-plugin 6, [path] contains only the directory.
environment.plugins.get('Compression').options.filename = '[path][base].gz[query]'
environment.plugins.get('Compression Brotli').options.filename = '[path][base].br[query]'

module.exports = environment.toWebpackConfig()
