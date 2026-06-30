module.exports = function(grunt, options) {

	'use strict';

	var _ = require('lodash'),
		indexer = require('../amaze_modules/assembleIndexer')(grunt);

	return {
		tasks: {

			assemble: {
				options: {
					deploy: options.deploy,
					creativeReview: options.creativeReview,
					subbrand: '<%= brand %>',
					layoutdir: '<%= project.dirs.views.layouts %>',
					partials: [
						'<%= project.dirs.views.elements %>/**/*.hbs',
						'<%= project.dirs.views.components %>/**/*.hbs',
						'<%= project.dirs.views.misc %>/**/*.hbs'
					],
					helpers: ['<%= project.dirs.handlebarsHelpers %>/**/*.js'],
					data: '<%= project.dirs.views.data %>/**/*.json'
				},
				templates: {
					options: {
						layout: 'template.hbs'
					},
					files: [{
						cwd: '<%= project.dirs.views.templates %>',
						dest: '<%= project.dirs.static.templates %>',
						expand: true,
						src: [
							'**/*.hbs'
						]
					}]
				},
				styleguide: {
					options: {
						layout: 'styleguide.hbs'
					},
					files: [{
						cwd: '<%= project.dirs.views.styleguide %>',
						dest: '<%= project.dirs.static.styleguide %>',
						expand: true,
						src: [
							'**/*.hbs'
						]
					}]
				},
				checkout: {
					options: {
						layout: 'checkout_template.hbs'
					},
					files: [{
						cwd: '<%= project.dirs.views.checkout_templates %>',
						dest: '<%= project.dirs.static.templates %>',
						expand: true,
						src: [
							'**/*.hbs'
						]
					}]
				}
			},

			indexer: {
				all: {
					options: {
						baseDir: '<%= project.dirs.static.main %>',
						template: 'index.hbs'
					},
					files: {
						'<%= project.dirs.static.main %>': [
							'<%= project.dirs.static.main %>/**/*.html',
							'!<%= project.dirs.static.main %>/**/index.html',
							'!<%= project.dirs.static.styleguide %>/_icons.html'
						]
					}
				}
			}
		}
	};
};
