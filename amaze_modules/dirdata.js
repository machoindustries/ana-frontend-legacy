'use strict';

var getDirs = require('./getDirs.js'),
	chalk = require('chalk'),
	path = require('path'),
	_ = require('lodash');

module.exports = function(grunt) {

	grunt.registerMultiTask('dirdata', '.', function() {

		var options = this.options({
			baseDir: '.',
			recurse: true
		});

		if(!this.files.length) {
			grunt.log.warn('No files found.');
		}

		console.log(options.baseDir);

		this.files.map(function (file) {

			return {
				dest: file.dest,
				dirs: getDirs(file.src, options)
			};

		}).forEach(writeJSON);
	});

	function writeJSON (contents) {

		grunt.log.writeln(chalk.blue('Writing: ' + contents.dest));
		grunt.file.write(contents.dest, JSON.stringify(_.pick(contents.dirs, 'paths')));
	}
};
