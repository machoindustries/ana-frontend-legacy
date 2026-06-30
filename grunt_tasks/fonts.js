'use strict';

module.exports = function(grunt, options) {

	return {
		tasks: {
			webfont: {
				icons: {
					options: {
						engine: 'node',
						stylesheet: 'scss',
						relativeFontPath: '/<%= project.dirs.fonts.out %>',
						htmlDemo: true,
						// Template first assembled from a handlebars template and then parsed by this task.
						htmlDemoTemplate: '<%= project.dirs.static.styleguide %>/_icons.html',
						destHtml: '<%= project.dirs.static.styleguide %>',
						template: '<%= project.dirs.styles.main %>/settings/_settings-icons-template.scss',
						normalize: true
					},
					src: '<%= project.dirs.images.icons %>/*.svg',
					dest: '<%= project.dirs.fonts.out %>',
					destCss: '<%= project.dirs.styles.main %>/settings'
				}
			}
		}
	};
};
