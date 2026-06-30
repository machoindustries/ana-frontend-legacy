'use strict';

var partitionBundle = require('partition-bundle'),
	path = require('path');

module.exports = function(grunt, options) {

	return {
		tasks: {

			copy: {
				templates: {
					expand: true,
					cwd: '<%= project.dirs.views.components %>',
					src: ['c-card.hbs', 'c-article-row.hbs', 'c-poll-widget-content.hbs'],
					dest: '<%= project.dirs.scripts.templates %>'
				}
			},

			modernizr: {
				all: {
					cache: true,
					devFile: '<%= project.dirs.scripts.main %>/<%= project.options.modernizrOutput %>',
					dest: '<%= project.dirs.scripts.out %>/<%= project.options.modernizrOutput %>',
					options: [
						'setClasses',
						'addTest',
						'html5printshiv',
						'testProp',
						'fnBind'
					],
					files: {
						src: [
							'<%= project.dirs.scripts.main %>/**/*.js',
							'<%= project.dirs.styles.main %>/**/*.scss',
							'<%= project.dirs.views.main %>/**/*'
						]
					},
					tests: ['flexbox', 'csstransforms', 'objectfit', 'cssgradients', 'csspointerevents', 'requestanimationframe'],
					uglify: true
				}
			},

			execute: {
				browserify: {
					src: ['browserify.js']
				},
				browserifyWatch: {
					options: {
						args: ['watch']
					},
					src: ['browserify.js']
				}
			},

			uglify: {
				options: {
					compress: {
						drop_console: true
					},
					preserveComments: false
				},
				all: {
					files: [{
						expand: true,
						cwd: '<%= project.dirs.scripts.out %>',
						src: ['*.js'],
						dest: '<%= project.dirs.scripts.out %>',
						ext: '.js'
					}]
				}
			}
		}
	};
};
