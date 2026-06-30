module.exports = function(grunt, options) {
    let autoPrefixer = require('autoprefixer');
    let cssMqPacker = require('css-mqpacker');
    let cssNano = require('cssnano');
    let unMq = require('postcss-unmq');
    let pixRem = require('pixrem');
    let sass = require('sass');

    let commonProcessors = [
        cssMqPacker({ sort: true }),
    ].concat(grunt.option('deploy') ?
        [ cssNano({
            discardComments: {
                removeAll: true } }) ] :
        []);

    return {
        tasks: {
            postcss: {
                options: {
                    map: !options.deploy,
                },
                screen: {
                    options: {
                        processors: [ autoPrefixer() ].concat(commonProcessors),
                    },
                    src: '<%= project.dirs.styles.out %>/<%= project.stylesheets.screen %>',
                },
                print: {
                    options: {
                        processors: [
                            require('pixrem')(), // add fallbacks for rem units
                            require('autoprefixer')(), // add vendor prefixes
                            require('cssnano')(), // minify the result
                        ],
                    },
                    src: '<%= project.dirs.styles.out %>/<%= project.stylesheets.print %>'
                },
                editor: {
                    options: {
                        processors: [
                            require('pixrem')(), // add fallbacks for rem units
                            require('autoprefixer')(), // add vendor prefixes
                            require('cssnano')(), // minify the result
                        ],
                    },
                    src: '<%= project.dirs.styles.out %>/editor.css'
                },
                editor_fix: {
                    options: {
                        processors: [
                            require('pixrem')(), // add fallbacks for rem units
                            require('autoprefixer')(), // add vendor prefixes
                            require('cssnano')(), // minify the result
                        ],
                    },
                    src: '<%= project.dirs.styles.out %>/editor-fix.css'
                },
            },

            sass: {
                options: {
                    implementation: sass,
                    includePaths: [ '<%= project.dirs.styles.main %>' ],
                },
                dev: {
                    options: {
                        sourceMap: true,
                    },
                    files: {
                        '<%= project.dirs.styles.out %>/screen.css': '<%= project.dirs.styles.main %>/screen.scss',
                        '<%= project.dirs.styles.out %>/print.css': '<%= project.dirs.styles.main %>/print.scss',
                        '<%= project.dirs.styles.out %>/editor.css': '<%= project.dirs.styles.main %>/editor.scss',
                        '<%= project.dirs.styles.out %>/editor-fix.css': '<%= project.dirs.styles.main %>/editor-fix.scss',
                    },
                },
                deploy: {
                    options: {
                        sourceMap: false,
                    },
                    files: {
                        '<%= project.dirs.styles.out %>/screen.css': '<%= project.dirs.styles.main %>/screen.scss',
                        '<%= project.dirs.styles.out %>/print.css': '<%= project.dirs.styles.main %>/print.scss',
                        '<%= project.dirs.styles.out %>/editor.css': '<%= project.dirs.styles.main %>/editor.scss',
                        '<%= project.dirs.styles.out %>/editor-fix.css': '<%= project.dirs.styles.main %>/editor-fix.scss',
                    },
                },
            },

            copy: {
                editorStyles: {
                    expand: true,
                    cwd: '<%= project.dirs.styles.out %>',
                    src: [ 'editor.css' ],
                    dest: '<%= project.dirs.styles.editorOut %>',
                },
            },
        },
    };
};
