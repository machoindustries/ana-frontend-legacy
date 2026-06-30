module.exports.register = function (Handlebars, options)  { 

	Handlebars.registerHelper( 'ifEqual', function( paramA, paramB, opts ){

		if( paramA === paramB ){
			return opts.fn(this);
		}
        else {
            return opts.inverse(this);
        }
	});

	Handlebars.registerHelper( 'ifNotEqual', function( paramA, paramB, opts ){

		if( paramA !== paramB ){
			return opts.fn(this);
		}
        else {
            return opts.inverse(this);
        }
	});

    Handlebars.registerHelper( 'ifGreaterThan', function( paramA, paramB, opts ){

        if( parseInt(paramA) > parseInt(paramB) ){
            return opts.fn(this);
        }
        else {
            return opts.inverse(this);
        }
    });

    Handlebars.registerHelper( 'ifLessThan', function( paramA, paramB, opts ){

        if( parseInt(paramA) < parseInt(paramB) ){
            return opts.fn(this);
        }
        else {
            return opts.inverse(this);
        }
    });

	Handlebars.registerHelper( 'idify', function( paramA ) {
		return paramA.split(' ').join('-').toLowerCase();
	});

    Handlebars.registerHelper({
        eq: function (v1, v2) {
            return v1 === v2;
        },
        ne: function (v1, v2) {
            return v1 !== v2;
        },
        lt: function (v1, v2) {
            return v1 < v2;
        },
        gt: function (v1, v2) {
            return v1 > v2;
        },
        lte: function (v1, v2) {
            return v1 <= v2;
        },
        gte: function (v1, v2) {
            return v1 >= v2;
        },
        and: function (v1, v2) {
            return v1 && v2;
        },
        or: function (v1, v2) {
            return v1 || v2;
        }
    });

    // NOTE - if the array being iterated contains primitive types (i.e. non-objects), they will be converted into objects.
    // The original value is assigned to the "val" property of the new object in this case.
    // From https://gist.github.com/burin/1048968
    Handlebars.registerHelper("eachIndex", function(paramA, opts) {
        
        var buffer = "";
        
        for (var i = 0; i < paramA.length; i++) {
            
            var item = paramA[i];

            if (typeof(item) === 'object') {
                
                item['index'] = i;

            } else {
                
                item = {
                    value: item,
                    index: i
                };
            }

            buffer += opts.fn(item);
        }

        return buffer;
    });

    Handlebars.registerHelper('ifCond', function (v1, operator, v2, options) {
        
        switch (operator) {
            case '==':
                return (v1 == v2) ? options.fn(this) : options.inverse(this);
            case '===':
                return (v1 === v2) ? options.fn(this) : options.inverse(this);
            case '<':
                return (v1 < v2) ? options.fn(this) : options.inverse(this);
            case '<=':
                return (v1 <= v2) ? options.fn(this) : options.inverse(this);
            case '>':
                return (v1 > v2) ? options.fn(this) : options.inverse(this);
            case '>=':
                return (v1 >= v2) ? options.fn(this) : options.inverse(this);
            case '&&':
                return (v1 && v2) ? options.fn(this) : options.inverse(this);
            case '||':
                return (v1 || v2) ? options.fn(this) : options.inverse(this);
            default:
                return options.inverse(this);
        }
    });
};