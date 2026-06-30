'use strict';

require('dotenv').config();

module.exports = function (grunt) {
    var deploy = grunt.option('deploy');
    var creativeReview = grunt.option('creative');

    // Dependencies
    var gruntHelpers = require('./incepto_modules/grunt-helpers.js')(deploy),
        jit = require('jit-grunt')(grunt),
        project = require('./Gruntproject.js'),
        time = require('time-grunt')(grunt);

    // Configs
    var configs = require('load-grunt-configs')(grunt, {
        pkg: grunt.file.readJSON('package.json'),
        deploy: deploy,
        creativeReview: creativeReview,
        project: project,
        config: {
            src: 'grunt_tasks/**/*.js'
        }
    });

    grunt.option('force', true);

    // Project configuration
    grunt.initConfig(configs);

    // Install Tasks
    grunt.registerTask('install', [
        'bowercopy'
    ]);

    // CSS Tasks
    grunt.registerTask('css',
        gruntHelpers.arrangeTasks(
            'webfont',
            'sass:' + (deploy ? 'deploy' : 'dev'),
            'postcss:screen',
            'postcss:print',
            'postcss:editor',
            'postcss:editor_fix')
    );

    // Font Tasks
    grunt.registerTask('fonts', [
        'copy:fonts'
    ]);

    // Favicon Tasks
    grunt.registerTask('favicon', [
        'copy:favicon'
    ]);

    // JavaScript Tasks
    grunt.registerTask('js',
        gruntHelpers.arrangeTasks(
            'eslint',
            'copy:scripts',
            'execute:browserify',
            {
                deploy: [
                    'uglify'
                ]
            }
        )
    );

    // Feature Detection Tasks
    grunt.registerTask('features', [
        'modernizr'
    ]);

    // Image Tasks
    grunt.registerTask('img',
        gruntHelpers.arrangeTasks({
            dev: [
                'copy:images'
            ],
            deploy: [
                'copy:images',
                'imagemin'
            ]
        })
    );

    // Static Tasks
    grunt.registerTask('static', ['assemble']);

    // Build Tasks
    grunt.registerTask('build',
        gruntHelpers.arrangeTasks(
            'clean',
            'install',
            'static',
            'indexer',
            'css',
            'js',
            'features',
            'img',
            'fonts',
            'favicon'
        )
    );

    // Frontend only (css/js)
    grunt.registerTask('frontend',
        gruntHelpers.arrangeTasks(
            'clean:scripts',
            'clean:styles',
            'css',
            'js',
            'features',
            'concurrent:watch'
        )
    );

    // Dev task
    grunt.registerTask('dev', ['build', 'concurrent:watch']);

    // Default Task
    grunt.registerTask('default', ['build']);
};
