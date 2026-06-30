'use script';

var _ = require('lodash'),
	path = require('path'),
	slash = require('slash'),
	pathJoin = _.compose(slash, _.spread(path.join.bind(path)), function () {
		return [].slice.call(arguments);
	});

var CLIENT_DIR = '_client',
	BASE_DIR = '',
	STATIC_DIR = pathJoin(BASE_DIR, 'build'),
	RESOURCES_DIR = pathJoin(BASE_DIR, '../wwwroot/assets/'),
	CLIENT_FONTS_DIR = pathJoin(CLIENT_DIR, 'fonts'),
	CLIENT_SCRIPTS_DIR = pathJoin(CLIENT_DIR, 'scripts'),
	CLIENT_STYLES_DIR = pathJoin(CLIENT_DIR, 'styles'),
	CLIENT_IMAGES_DIR = pathJoin(CLIENT_DIR, 'images'),
	VIEWS_DIR = pathJoin(BASE_DIR, 'views'),
	HANDLEBARS_HELPERS_DIR = pathJoin(BASE_DIR, 'handlebars_helpers'),
	EDITOR_STYLES_DIR = pathJoin(BASE_DIR, '../ClientResources/Styles/');

var dirs = {
	client: CLIENT_DIR,
	base: BASE_DIR,
	nodeModules: pathJoin(BASE_DIR, 'node_modules'),
	handlebarsHelpers: HANDLEBARS_HELPERS_DIR,
	scripts: {
		main: CLIENT_SCRIPTS_DIR,
		lib: pathJoin(CLIENT_SCRIPTS_DIR, 'lib'),
		bower: pathJoin(CLIENT_SCRIPTS_DIR, 'lib', 'bower'),
		src: pathJoin(CLIENT_SCRIPTS_DIR, 'src'),
		components: pathJoin(CLIENT_SCRIPTS_DIR, 'src', 'components'),
		modules: pathJoin(CLIENT_SCRIPTS_DIR, 'src', 'modules'),
		services: pathJoin(CLIENT_SCRIPTS_DIR, 'src', 'services'),
		templates: pathJoin(CLIENT_SCRIPTS_DIR, 'src', 'templates'),
		views: pathJoin(CLIENT_SCRIPTS_DIR, 'src', 'views'),
		values: pathJoin(CLIENT_SCRIPTS_DIR, 'src', 'values'),
		out: pathJoin(RESOURCES_DIR, 'js')
	},
	styles: {
		main: CLIENT_STYLES_DIR,
		elements: pathJoin(BASE_DIR, 'elements'),
		components: pathJoin(BASE_DIR, 'components'),
		out: pathJoin(RESOURCES_DIR, 'css'),
		editorOut: EDITOR_STYLES_DIR,
		lib: pathJoin(CLIENT_STYLES_DIR, 'lib')
	},
	images: {
		main: CLIENT_IMAGES_DIR,
		icons: pathJoin(CLIENT_IMAGES_DIR, 'icons'),
		out: pathJoin(RESOURCES_DIR, 'img')
	},
	fonts: {
		main: CLIENT_FONTS_DIR,
		out: pathJoin(RESOURCES_DIR, 'fonts')
	},
	static: {
		main: STATIC_DIR,
		components: pathJoin(STATIC_DIR, 'components'),
		templates: pathJoin(STATIC_DIR, 'templates'),
		styleguide: pathJoin(STATIC_DIR, 'styleguide')
	},
	views: {
		data: pathJoin(BASE_DIR, 'data'),
		main: VIEWS_DIR,
		layouts: pathJoin(VIEWS_DIR, 'layouts'),
		elements: pathJoin(VIEWS_DIR, 'elements'),
		components: pathJoin(VIEWS_DIR, 'components'),
		misc: pathJoin(VIEWS_DIR, 'misc'),
		templates: pathJoin(VIEWS_DIR, 'templates'),
		checkout_templates: pathJoin(VIEWS_DIR, 'checkout_templates'),
		styleguide: pathJoin(VIEWS_DIR, 'styleguide')
	}
};

var options = {
	modernizrOutput: 'modernizr-custom.js'
};

var stylesheets = {
	screen: 'screen.css',
	ie9: 'screen-ie9.css',
	ie8: 'screen-ie8.css',
	print: 'print.css'
};

module.exports = {
	dirs: dirs,
	options: options,
	stylesheets: stylesheets
};
