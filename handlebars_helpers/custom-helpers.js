'use strict';

(function (root, factory) {

    if (typeof define === 'function' && define.amd) {
        define(['underscore'], factory);
    }
    else if (typeof module === 'object' && module.exports) {
        module.exports = factory(require('lodash'));
    }
    else {
        root.returnExports = factory();
    }

}(this, function (_) {

	function getHelpers(handlebars) {

		var helpers = {
			/**
			 * Creates the attribute value of img srcset attributes from a supplied URL and comma separated string of dimensions.
			 * @param  {String} url 	String representing the image url.
			 * @param  {String} dimStr 	Comma separated string representing the required dimensions.
			 * @param  {Object}  		options Handlebars options object.
			 * @return {String}        	String representing a series of attributes separated with a space.
			 *
			 * @example
			 * {{srcDim 'imageUrl.jpg' '200/300 400/500'}} = 'imageUrl.jpg/300/450 200w, imageUrl.jpg/600/750 400w'
			 */
			srcDim: function(url, dimStr, options) {

				var mode = _.get(options, 'hash.mode');

				return _.isString(url) && _.isString(dimStr) ? getArray(dimStr, ',')
					.map(_.partial(getArray, _, '/'))
					.map(function (sizes) {
						return url + '?w=' + Math.round(sizes[0] * 1.5) +
							(sizes[1] ? '&h=' + Math.round(sizes[1] * 1.5) : '') +
							(mode ? '&mode=' + mode : '') +
							' ' + sizes[0] + 'w';
					}).join(',') : '';
			},

			/**
			 * Creates the attribute value of img srcset attributes from a supplied URL and comma separated string of densities.
			 * @param  {String} 		url 	String representing the image url.
			 * @param  {String}			densStr Comma separated string representing the required densities.
			 * @param  {Number|String} 	width 	Required image width.
			 * @param  {Number|String} 	height 	(Optional) Required image height.
			 * @param  {Object}  		options Handlebars options object.
			 * @return {String}        	String 	representing a series of attributes separated with a space.
			 *
			 * @example
			 * {{srcDns 'imageUrl.jpg' 170 '200/300 400/500'}} = 'imageUrl.jpg/400/500 1x, imageUrl.jpg/800/1000 2x'
			 */
			srcDns: function(url, densStr, width, height, options) {

				var w, h;

				if (arguments.length < 5) {
					options = height;
				}
				else {
					h = _.isNumber(height) ? height : _.isString(height) && +height;
				}

				var mode = _.get(options, 'hash.mode');

				w = _.isNumber(width) ? width : _.isString(width) && +width;

				return _.isString(url) && _.isString(densStr) && w ? getArray(densStr, ',')
					.map(function (density) {
						density = +density;
						return url + '?w=' + Math.round(density * w) +
							(h ? '&h=' + Math.round(density * h) : '') +
							(mode ? '&mode=' + mode : '') +
							' ' + density + 'x';
					}).join(',') : '';
			},

			/**
			* Allows you to iterate through a block of code a finate amount of times
			* @param  {Number} 		n 		Number of times you want the code to be iterated
			* @param  {Object}  	item 	Any object you wish to pass through to the block
			* @param  {Object}  	options Handlebars options object.
			* @return {Object}      		Object with an 'index' and 'item' property representing the block.
			*
			* @example
			* {{#times 5 rating}}
			*	<p>items.[0], items.[0]
			* {{/times}}
			*/
			times: function (n, item, options) {

				var accum = '';

				for (var i = 0; i < n; i++) {
					accum += options.fn({
						index: i,
						item: item
					});
				}

				return accum;
			},


			/**
			 * Creates a string of space-separated attributes from a comma separated string.
			 * @param  {String} attrStr Comma separated string representing attributes.
			 * @param  {Object} options Handlebars options object.
			 * @return {String}        	String representing a series of attributes separated with a space.
			 */
			setAttrs: function (attrStr, options) {

				var attrs = _.isString(attrStr) ? getKeyValuePairs(attrStr)
					.reduce(function (obj, attrs) {
						obj[_.kebabCase(attrs[0])] = attrs[1];
						return obj;
					}, {}) : {};

				return attrs ? Object.keys(attrs).map(function (key) {
					return key + (attrs[key] ? '="' + attrs[key] + '"' : '');
				}).join(' ') : '';
			},

			/**
			 * Creates a string of space-separated classes from a comma separated string.
			 * @param  {String} classesStr	Comma separated string representing classes.
			 * @param  {Object} options 	Handlebars options object.
			 * @return {String}        		String representing a series of classes separated with a space.
			 */
			setClasses: function (classesStr, options) {

				return _.isString(classesStr) ? getArray(classesStr).join(' ') : '';
			},

			/**
			 * Creates a string of space-separated data attributes from a comma separated string, note any duplicates are replaced in the order in which they are declared and any blank values for 'data-require' are removed.
			 * @param  {String} dataStr 	Colon separated string representing data attribute name value pairs.
			 * @param  {Object} options 	Handlebars options object.
			 * @return {String}        		String representing a series of data attributes separated with a space.
			 * @example
			 * setData('name1: val1, name2: val2'); // 'data-name1=val1 data-name2=val2'
			 */
			setData: function (dataStr, options) {

				var data = _.isString(dataStr) ? getKeyValuePairs(dataStr)
					.reduce(function (obj, attrs) {
						obj[_.kebabCase(attrs[0])] = attrs[1];
						return obj;
					}, {}) : {};

				return data ? Object.keys(data).filter(function (key) {
						return key !== 'require' || (data[key] && data[key] !== 'null');
					})
					.map(function (key) {
						return 'data-' + key + (data[key] ? '="' + data[key] + '"' : '');
					}).join(' ') : '';
			},

			/**
			 * Creates a string of space-separated aria attributes from a comma separated string, note any duplicates are replaced in the order in which they are declared.
			 * @param  {String} ariaStr 	Colon separated string representing aria attribute name value pairs.
			 * @param  {Object} options 	Handlebars options object.
			 * @return {String}        		String representing a series of aria attributes separated with a space.
			 * @example
			 * setAria('name1: val1, name2: val2'); // 'aria-name1=val1 aria-name2=val2'
			 */
			setAria: function (ariaStr, options) {

				var aria = _.isString(ariaStr) ? getKeyValuePairs(ariaStr)
					.reduce(function (obj, attrs) {
						obj[_.kebabCase(attrs[0])] = attrs[1];
						return obj;
					}, {}) : {};

				return aria ? Object.keys(aria).map(function (key) {
						return 'aria-' + key + (aria[key] ? '="' + aria[key] + '"' : '');
					}).join(' ') : '';
			},

			/**
			 * Creates a string of space-separated classes joining the supplied base class with a comma separated string of modifiers.
			 * @param  {String} baseClass 	String representing the base class to join with the supplied modifiers.
			 * @param  {String} modifierStr	Comma separated string representing class modifiers.
			 * @param  {Object} options 	Handlebars options object.
			 * @return {String}        		String representing a series of classes separated with a space.
			 */
			setModifiers: function (baseClass, modifierStr, options) {

				return _.isString(baseClass) && _.isString(modifierStr) ? baseClass + ' ' + getArray(modifierStr).map(function (modifier) {
					return baseClass + '--' + modifier;
				}).join(' ') : _.isString(baseClass) ? baseClass : '';
			},

			/**
			 * Creates a concatenated string joining each of the supplied arguments together.
			 * @params...	{String} Set of strings representating the strings to be concatenated.
			 * @return		{String} Concatenated string.
			 */
			concatStr: function () {

				return sanitiseArgs(getArgs(arguments)).join('');
			},

			/**
			 * Creates a concatenated string joining each of the supplied arguments together separated by a comma.
			 * @params...	{String} Set of strings representating the strings to be concatenated.
			 * @return 		{String} Concatenated comma separated string.
			 */
			concatArr: function () {

				return sanitiseArgs(getArgs(arguments)).join(',');
			},

			/**
			 * Creates a concatenated string joining each of the supplied arguments together separated by a colon.
			 * @param	{String} keyStr 	String representing the key.
			 * @param	{String} valStr 	(Optional) String representing the value.
			 * @param  	{Object} options	Handlebars options object.
			 * @return 	{String} 			Concatenated colon delimited string representing a key value pair.
			 */
			pairStr: function (keyStr, valStr, options) {

				return sanitiseArgs(getArgs(arguments)).join(':');
			},

			/**
			 * Converts an object into a JSON string with the option to omit the outer braces.
			 * @param  {Object} 	obj              	Object from which to create a string.
			 * @param  {Boolean} 	stripOuterBraces	Option to remove the outer braces.
			 * @param  {Object}  	options 			Handlebars options object.
			 * @return {String}      	            	Stringified version of object.
			 */
			toJSONStr: function (obj, stripOuterBraces, options) {

				if (arguments.length < 3) {
					options = stripOuterBraces;
					stripOuterBraces = false;
				}

				var strip = _.isBoolean(stripOuterBraces) && stripOuterBraces;
				return  strip ? _.trim(/^{(.*)}$/g.exec(JSON.stringify(obj))[1]) : JSON.stringify(obj);
			},

			/**
			 * Converts any object type to a Boolean using standard JS type coercion.
			 * @param  {Object} 	type        Object from which to convert into a Boolean.
			 * @param  {Object}  	options 	Handlebars options object.
			 * @return {Boolean}      	        Boolean type equivalent.
			 */
			toBool: function (type, options) {

				return !!type;
			},

			/**
			 * Encodes a string.
			 * @param  {String} str		Target string.
			 * @param  {Object} options Handlebars options object.
			 * @return {String}        	Encoded URI string.
			 */
			encodeURI: function (str, options) {

				return _.isString(str) ? encodeURIComponent(str) : '';
			},

			/**
			 * Decodes an encoded URI.
			 * @param  {String} encStr 	Encoded URI string.
			 * @param  {Object} options Handlebars options object.
			 * @return {String}        	Decoded URI string.
			 */
			decodeURI: function (encStr, options) {

				return _.isString(encStr) ? decodeURIComponent(encStr) : '';
			},

			/**
			 * Simple switch, returns either the original value give it is a truthy String or Number,
			 * or the optionally provided alternate defaulting to an empty string if neither are of type String or Number.
			 * @param  {String | Number} value String or number to pass if 'value' is truthy;
			 * @param  {String | Number} alt   String or number to pass if 'value' is falsy;
			 * @return {String | Number}       Returned value or alternate value.
			 */
			take: function (value, alt) {

				return ((_.isString(value) || _.isNumber(value)) && value) ||
					((_.isString(alt) || _.isNumber(alt)) && alt) || '';
			},

			/**
			 * Similar to a ternary expression, tests the value and returns the appropriate String or Number
			 * defaulting to an empty String if neither are of type String or Number.
			 * @param  {*} 				 value Ternary test.
			 * @param  {String | Number} pass  String or number to pass if test returns true.
			 * @param  {String | Number} fail  (Optional) String or number to pass if test returns false.
			 * @return {String | Number} 	   Returned pass or fail value.
			 */
			either: function (value, pass, fail) {

				return value ?
					(_.isString(pass) || _.isNumber(pass)) && pass :
					(_.isString(fail) || _.isNumber(fail)) ? fail : '';
			},

			/**
			 * Returns the inverse of passed value.
			 * @param  {*} 			value 	Boolean value to invert (coerced if necessary).
			 * @param  {Object}  	options Handlebars options object.
			 * @return {Boolean}       		Inverted value.
			 */
			not: function (value, options) {

				return !!!value;
			},

			/**
			 * Coverts the first chacter in string to upper case.
			 * @param  {string} str 	String to convert.
			 * @param  {Object} options Handlebars options object.
			 * @return {String}     	Transformed string.
			 */
			capitalizeFirst: function (str, options) {

				return _.isString(str) ? str.charAt(0).toUpperCase() + str.slice(1) : '';
			},

			/**
			 * Converts a number or pass-through string value into into a string.
			 * @param  {String | Number}	arg 	Argument to convert into a string.
			 * @param  {Object}  			options Handlebars options object.
			 * @return {String}     				Transformed string.
			 */
			toString: function (arg, options) {

				return (_.isString(arg) || _.isNumber(arg)) ? arg.toString() : '';
			},

			/**
			 * Converts a string or number value into a number.
			 * @param  {String | Number}	arg 	Argument to convert into a string.
			 * @param  {Object}  			options Handlebars options object.
			 * @return {Number}     				Transformed number.
			 */
			toNumber: function (arg, options) {

				return (_.isString(arg) || _.isNumber(arg)) && Number(arg);
			},

			/**
			 * Iterates over the context adds position instead of index which is zero-index.
			 * @param  {Object} context Context of which to iterate over.
			 * @param  {Object} options Handlebars options object.
			 */
			iter: function (context, options) {

			    var ret = "";
			    for (var i = 0, j = context.length; i < j; i++) {
			        ret += options.fn(_.extend(context[i], {position: i + 1}));
			    }
			    return ret;
			},

			/**
			 * Returns escaped html {{#escapeHTML}} will be escaped {{/escapeHTML}}
			 * @param  {Object} @param  options Handlebars options object.
			 */
			escapeHTML: function(options) {

				return _.escape(options.fn(this));
			},

			/**
			 * Outputs a script tag with console.log passed the arg being passed in
			 * @param  {*} 		 arg 	 The argument to be logged.
			 * @param  {Object}  options Handlebars options object.
			 * @return {String} 		 A script tag with log of the argument.
			 * @example
			 * {{{ log title }}}
			 */
			log: function (arg, options) {

				return '<script>console.log(' + JSON.stringify(arg, null, '\t') + ')</script>';
			},

			/**
			 * Translates a string based on a supplied key and any number of additional arguments for dynamic replacements.
			 * @params...	{String} Set of parameters which should lead with a 'key' and any
			 * 	additional arguments which will replace '{i}' placeholder in the translation value, e.g. {{tr "key" 1 2 }}
			 * @return 		{String} The translated string.
			 */
			tr: function () {

				var args = sanitiseArgs(getArgs(arguments)),
					key = args[0],
					trArgs = args.slice(1),
					translation = _.get(localization, 'translations[' + key + ']');

				if (translation) {

					return translation.replace(/({\d})/g, function (regExMatch) {
						var index = parseInt(regExMatch.match(/(\d)/g), 10);
						return _.isFinite(index) ?
							(index < trArgs.length ? trArgs[index] : regExMatch) :
							regExMatch;
					});
				}

				return key;
			},

			/**
			 * Merges a series of objects together, if an argument is a string, it is assumed to be a JSON string and a parse will be attempted.
			 * @params...	{String | Object } 	Set of Objects / JSON Strings to be merged.
			 * @return 		{Object} 			The merged object.
			 */
			merge: function () {

				return getArgs(arguments).reduce(function (result, arg) {

					var obj = _.isString(arg) ? JSON.parse(arg) : arg;
					return _.merge(result, obj);

				}, {});
			},

			/**
			 * Gets the value of an object from a given key.
			 * @param  {Object} obj 	The target object.
			 * @param  {String} key 	The object key.
			 * @param  {Object} options Handlebars options object.
			 * @return {Object}     	The object value.
			 */
			getValue: function (obj, key, options) {

				return (_.isObject(obj) && _.isString(key)) && _.get(obj, key);
			}
		};

		return helpers;
	}

    /**
     * Ensures a list of arguments are sanitised strings / numbers for further processing.
     * @param  {Array} values 	A list of values to sanitise.
     * @return {Array}        	Sanitised list of values.
     */
    function sanitiseArgs(values) {

		return values.map(function (arg) {
			return _.isBoolean (arg) ? arg.toString() : arg;
		}).filter(function (arg) {
			return _.isString(arg) || _.isNumber(arg);
		});
    }

    /**
     * Converts a list of key value pairs represented as a string e.g. "key1:value1, key2:value2" into several arrays with the key value pairs separated.
     * @param  {String} valStr String in which to perform the key value pairs transformation
     * @return {Array}         Array of key value pair arrays.
     */
	function getKeyValuePairs(valStr) {

		return getArray(valStr.replace(/["]/g, ''), ',').map(_.partial(getArray, _, ':', true));
	}

	/**
	 * Returns an array from a string splitting the supplied seperator pattern (comma by default).
	 * @param  {String} str       	String from which to split using hte designated separator in order to form an array.
	 * @param  {String} sep       	The pattern in which to apply the separation.
	 * @param  {Boolean} firstOnly 	(Optional) Can be set to only split the string on the first occurence of the separator.
	 * @return {Array}           	The evaluated array.
	 */
	function getArray(str, sep, firstOnly) {

		sep = sep || ',';

		var pattern = firstOnly ? new RegExp(sep + '(.+)?') : sep;

		return _.without(str.split(pattern).map(function (item) {
			return _.trim(item);
		}), '');
	}

	/**
	 * Returns an array of arguments minus the handlebars final options object.
	 * @param  {Object} argObj    Arguments object.
	 * @return {Array}            Array of arguments.
	 */
	function getArgs(argObj) {

		var args = Array.prototype.slice.call(argObj);

		return args.slice(0, args.length - 1);
	}

	return {

    	register: function(Handlebars, options) {

			Handlebars.registerHelper(getHelpers(Handlebars));
		}
    };
}));
