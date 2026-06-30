var	jsonfile = require('jsonfile'),
	_ = require('lodash');

module.exports = function (url, req, res, next) {

	jsonfile.readFile(url, function(err, obj) {

		if(obj) {

			res.status(200).json(_.merge(obj, {
				success: true
			}));
		}
		else {

			res.status(500).send({
				error: 'Unable to retrieve JSON'
			});
		}
	});
};
