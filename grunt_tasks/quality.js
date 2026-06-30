'use strict';

module.exports = function(grunt, options) {

	return {
		tasks: {
			eslint: {
				options: {
					configFile: '<%= project.dirs.scripts.main %>/.eslintrc.js'
				},
				all:{
					src: [
						'<%= project.dirs.scripts.main %>/**/*.js',
						'!<%= project.dirs.scripts.lib %>/**/*',
						'!<%= project.dirs.scripts.main %>/<%= project.options.modernizrOutput %>'
					]
				}
			}
		}
	};
};
