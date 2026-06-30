let _ = require('lodash'),
    browserify = require('browserify'),
    watchify = require('watchify'),
    babelify = require('babelify'),
    aliasify = require('aliasify'),
    path = require('path'),
    slash = require('slash'),
    paths = require('./Gruntproject').dirs,
    partitionBundle = require('partition-bundle'),
    grunt = require('grunt'),
    fs = require('fs'),
    browserifyShim = require('browserify-shim');

let watch = _.includes(process.argv, 'watch');

let b = browserify([ './main.js' ], {
    basedir: './' + paths.scripts.main,
    debug: true,
    cache: watch && {},
    packageCache: watch && {},
});

function bundle () {
    grunt.log.ok('[BROWSERIFY]: bundle created on ', new Date());
    b.bundle()
        .on('error', function(err) {
            grunt.log.error('[BROWSERIFY]: error ', err);
            // grunt.warn('');
        })
        .pipe(process.stdout);
}

// b.add('./_client/scripts/main.js');

b.transform(babelify, {
    sourceMaps: true,
    presets: [ 'es2015' ],
    plugins: [
        [ 'transform-es2015-modules-commonjs', { loose: true } ],
        [ 'transform-es3-property-literals', {} ],
        [ 'transform-es3-member-expression-literals', {} ],
    ],
    compact: false,
});

b.transform(browserifyShim, {
    global: true,
});

b.transform('hbsfy');

b.transform(aliasify, {
    aliases: {
        'bower': './' + paths.scripts.bower,
        'src': './' + paths.scripts.src,
        'components': './' + paths.scripts.components,
        'modules': './' + paths.scripts.modules,
        'services': './' + paths.scripts.services,
        'views': './' + paths.scripts.views,
        'values': './' + paths.scripts.values,
        'templates': './' + paths.scripts.templates
    },
});

b.plugin(partitionBundle, {
    map: './' + paths.scripts.main + '/browserify-mapping.json',
    output: './' + paths.scripts.out,
    main: './main',
    url: '/' + paths.scripts.out
});

if (watch) {
    b.plugin(watchify);
}

b.on('update', bundle);
bundle();
