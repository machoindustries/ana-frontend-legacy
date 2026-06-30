'use strict';

var _ = require('lodash');
var path = require('path');
var express = require('express');
var router = express.Router();
var getJSON = require('./helpers/getJSON');
/* var accountPaymentAPI = require('./controllers/account-payment-api');
var checkoutAPI = require('./controllers/checkout-api');
var orderSummaryAPI = require('./controllers/order-summary-api'); */
var dataPath = path.join(process.cwd(), 'data');
var samplesPath = path.join(dataPath, 'api-samples');

router.get('/static-test', _.partial(getJSON, path.join(samplesPath, 'static-test.json')));
/* router.get('/account-payment-api', accountPaymentAPI);
router.get('/checkout-api', checkoutAPI);
router.get('/order-summary-api', orderSummaryAPI); */

module.exports = router;
