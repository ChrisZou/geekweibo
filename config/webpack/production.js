process.env.NODE_ENV = process.env.NODE_ENV || 'production'

const environment = require('./environment')

// In compression-webpack-plugin 6, [path] contains only the directory.
environment.plugins.get('Compression').options.filename = '[path][base].gz[query]'
environment.plugins.get('Compression Brotli').options.filename = '[path][base].br[query]'

module.exports = environment.toWebpackConfig()
