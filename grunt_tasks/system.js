'use strict';

module.exports = function(grunt, options) {

    return {
        tasks: {
            clean: {
                options: { force: true },
                static: ['<%= project.dirs.static.main %>/*'],
                templates: ['<%= project.dirs.scripts.templates %>/*'],
                images: ['<%= project.dirs.images.out %>/**/*'],
                fonts: ['<%= project.dirs.fonts.out %>/**/*'],
                scripts: ['<%= project.dirs.scripts.out %>/**/*'],
                styles: ['<%= project.dirs.styles.out %>/**/*']
            },

            concurrent: {
                options: {
                    logConcurrentOutput: true
                },
                watch: {
                    tasks: ['watch', 'execute:browserifyWatch']
                }
            },

            copy: {
                modernizr: {
                    src: '<%= project.dirs.scripts.main %>/<%= project.options.modernizrOutput %>',
                    dest: '<%= project.dirs.scripts.out %>/<%= project.options.modernizrOutput %>'
                },
                images: {
                    expand: true,
                    cwd: '<%= project.dirs.images.main %>',
                    src: ['**/*.{png,jpg,gif,svg,ico}', '!icons/**/*', '!sprite/**/*'],
                    dest: '<%= project.dirs.images.out %>'
                },
                fonts: {
                    expand: true,
                    cwd: '<%= project.dirs.fonts.main %>',
                    src: ['**/*.{eot,svg,ttf,woff}'],
                    dest: '<%= project.dirs.fonts.out %>'
                },
                favicon: {
                    src: '<%= project.dirs.client %>/favicon.ico',
                    dest: '<%= project.dirs.static.main %>/favicon.ico'
                },
                scripts: {
                    files: {
                    	'<%= project.dirs.scripts.out %>/jquery.js': '<%= project.dirs.scripts.lib %>/jquery.js',
                    	'<%= project.dirs.scripts.out %>/jquery.min.js': '<%= project.dirs.scripts.lib %>/jquery.min.js',
                    	'<%= project.dirs.scripts.out %>/es5-shim.js': '<%= project.dirs.scripts.lib %>/es5-shim.js',
                    	'<%= project.dirs.scripts.out %>/es5-shim.min.js': '<%= project.dirs.scripts.lib %>/es5-shim.min.js',
                    	'<%= project.dirs.scripts.out %>/es5-sham.js': '<%= project.dirs.scripts.lib %>/es5-sham.js',
                    	'<%= project.dirs.scripts.out %>/es5-sham.min.js': '<%= project.dirs.scripts.lib %>/es5-sham.min.js',
                    	'<%= project.dirs.scripts.out %>/jquery-ui.js': '<%= project.dirs.scripts.lib %>/jquery-ui.js',
                    	'<%= project.dirs.scripts.out %>/jquery-ui.min.js': '<%= project.dirs.scripts.lib %>/jquery-ui.min.js',
                    	'<%= project.dirs.scripts.out %>/modernizr-custom.js': '<%= project.dirs.scripts.lib %>/modernizr-custom.js',
                    	'<%= project.dirs.scripts.out %>/cdc.js': '<%= project.dirs.scripts.lib %>/cdc.js',						
                    	'<%= project.dirs.styles.out %>/cdc.css': '<%= project.dirs.styles.lib %>/cdc.css',
                    	'<%= project.dirs.styles.out %>/system.css': '<%= project.dirs.styles.lib %>/system.css',
                        '<%= project.dirs.styles.out %>/ToolButton.css': '<%= project.dirs.styles.lib %>/ToolButton.css',
                        '<%= project.dirs.scripts.out %>/entry.js': '<%= project.dirs.scripts.lib %>/entry.js',
                        '<%= project.dirs.scripts.out %>/StringList.js': '<%= project.dirs.scripts.lib %>/StringList.js'
                    }
                }
            },

            watch: {
                options: {
                    interrupt: true,
                    interval: 1000,
                    livereload: true
                },
                styles: {
                    files: [
                        '<%= project.dirs.styles.main %>/**/*.scss',
                        '<%= project.dirs.images.icons %>/**/*',
                        '!<%= project.dirs.styles.main %>/**/<%= project.options.webfontOutput %>'
                    ],
                    tasks: ['css']
                },
                images: {
                    files: [
                        '<%= project.dirs.images.main %>/**/*',
                        '!<%= project.dirs.images.icons %>/**/*'
                    ],
                    tasks: ['img']
                },
                static: {
                    files: [
                        '<%= project.dirs.views.main %>/**/*.hbs',
                        '<%= project.dirs.views.data %>/*.json'
                    ],
                    tasks: ['static', 'indexer']
                }
            }
        }
    };
};
