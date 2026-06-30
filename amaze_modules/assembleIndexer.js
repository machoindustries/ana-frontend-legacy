'use strict';

var getDirs = require('./getDirs.js'),
	path = require('path'),
	_ = require('lodash');

module.exports = function(grunt) {

	grunt.registerMultiTask('indexer', '.', function() {

		var options = this.options({
			baseDir: null,
			assembleOptions: null
		});

		if (!this.files.length) {
			grunt.log.warn('No files found.');
		}

		this.files.map(function (file) {
			return collatePages([], getDirs(file.src, options));
		}).forEach(_.partial(writeFiles, options, grunt));
	});
};

function collatePages (pages, content) {

	if (content.paths) {

		pages.push({
			filename: path.join(content.url, 'index.html'),
			data: {
				title: 'Index',
				paths: content.paths
			}
		});

		content.paths.forEach(_.partial(collatePages, pages));
	}

	return pages;
}

function writeFiles (options, grunt, pages) {

	if (!grunt.config.get('assemble')) {
		throw new Error('Indexer must be ran along side grunt-assemble');
	}

	grunt.config.set('assemble.indexer', {
		options: _.extend({
			layout: options.template,
			pages: pages
		}, options.assembleOptions),
		src: '!*',
		dest: options.baseDir
	});

	grunt.task.run('assemble:indexer');
}

