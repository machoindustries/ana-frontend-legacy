'use strict';

var url = require('url'),
	path = require('path');

module.exports = function (req, res, next) {

	var regEx = /(placeholder.(jpg|png|gif))/ig,
		placeholderSrc = regEx.test(path.parse(req.path).base),
		query = url.parse(req.url, true).query;

	if (placeholderSrc) {
		res.redirect('https://placehold.it/' + query.w + (query.h ? 'x' + query.h : ''));
	}
	else {
		next();
	}
};
