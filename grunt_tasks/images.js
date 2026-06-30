'use strict';

module.exports = function(grunt, options) {

	return {
		tasks: {
			imagemin: {
				prod: {
					options: {
						optimizationLevel: 7
					},
					files: [{
						expand: true,
						cwd: '<%= project.dirs.images.out %>',
						src: ['**/*.{png,jpg,gif,svg}'],
						dest: '<%= project.dirs.images.out %>'
					}]
				}
			},
		}
	};
};
