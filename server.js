'use strict';

require('dotenv').config();

const PORT = process.env.WEB_SERVER_PORT

var _ = require('lodash'),
	api = require('./api/api'),
	compression = require('compression'),
	cors = require('./middlewares/cors'),
	resource = require('./middlewares/resource'),
	error = require('./middlewares/error'),
	express = require('express'),
	path = require('path'),
	placeholder = require('./middlewares/placeholder'),
	slash = require('slash'),
	app = express();


app.use(compression());
app.use(express.static('../'));

app.use(cors);
app.use('/api', api);
app.use(placeholder);
app.use(resource);

app.use(_.partial(error, 404));

var server = app.listen(PORT, function () {
  console.log(`Listening on http://localhost:${PORT}`)
});
