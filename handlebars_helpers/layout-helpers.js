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

			extend: function (name, customContext, options) {
				// Make `customContext` optional
				if (arguments.length < 3) {
					options = customContext;
					customContext = undefined;
				}

				options = options || {};

				var fn = options.fn || noop,
					context = mixin({}, _.isUndefined(customContext) && this, options.hash),
					data = handlebars.createFrame(options.data),
					template = handlebars.partials[name];

				// Partial template required
				if (template == null) {
					throw new Error('Missing partial: \'' + name + '\'');
				}

				// Compile partial, if needed
				if (typeof template !== 'function') {
					template = handlebars.compile(template);
				}

				// Add overrides to stack
				getStack(context).push(fn);

				// Render partial
				return template(context, { data: data });
			},

			embed: function () {
				var context = mixin({}, this || {});

				// Reset context
				context.$$layoutStack = null;
				context.$$layoutActions = null;

				// Extend
				return helpers.extend.apply(context, arguments);
			},

			block: function (name, options) {
				options = options || {};

				var fn = options.fn || noop,
					data = handlebars.createFrame(options.data),
					context = this || {};

				applyStack(context);

				return getActionsByName(context, name).reduce(
					applyAction.bind(context),
					fn(context, { data: data })
				);
			},

			content: function (name, options) {
				options = options || {};

				var fn = options.fn,
					data = handlebars.createFrame(options.data),
					hash = options.hash || {},
					mode = hash.mode || 'replace',
					context = this || {};

				applyStack(context);

				// Getter
				if (!fn) {
					return name in getActions(context);
				}

				// Setter
				getActionsByName(context, name).push({
					options: { data: data },
					mode: mode.toLowerCase(),
					fn: fn
				});
			}
	    };

	    return helpers;
    };

	function noop() {

		return '';
	}

	function getStack(context) {

		return context.$$layoutStack || (
			context.$$layoutStack = []
		);
	}

	function applyStack(context) {

		var stack = getStack(context);

		while (stack.length) {
			stack.shift()(context);
		}
	}

	function getActions(context) {

		return context.$$layoutActions || (
			context.$$layoutActions = {}
		);
	}

	function getActionsByName(context, name) {

		var actions = getActions(context);

		return actions[name] || (
			actions[name] = []
		);
	}

	function applyAction(val, action) {

		var context = this;

		function fn() {
			return action.fn(context, action.options);
		}

		switch (action.mode) {
			case 'append': {
				return val + fn();
			}
			case 'prepend': {
				return fn() + val;
			}
			case 'replace': {
				return fn();
			}
			default: {
				return val;
			}
		}
	}

	function mixin(target) {

		var arg, key,
			len = arguments.length,
			i = 1;

		for (; i < len; i++) {
			arg = arguments[i];

			if (!arg) {
				continue;
			}

			for (key in arg) {
				// istanbul ignore else
				if (arg.hasOwnProperty(key)) {
					target[key] = arg[key];
				}
			}
		}

		return target;
	}

    return {

    	register: function(Handlebars, options) {

			Handlebars.registerHelper(getHelpers(Handlebars));
		}
    };

}));
