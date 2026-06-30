'use strict';

var path = require('path'),
	fs = require('fs'),
	_ = require('lodash');

module.exports = function getDirs (fileSrc, options) {

	var baseDir = convertPath(options.baseDir) + '/';

	return _.extend(createNode('index', path.sep), {
		paths: fileSrc.reduce(function (paths, src) {

			src = convertPath(src);
			src = !~src.indexOf(baseDir) ? src : src.substr(baseDir.length);

			var srcObj = path.parse(src),
				dirs = !!srcObj.dir.length && srcObj.dir.split('/');

			if(dirs) {
				dirs.reduce(_.partial(createDirectories, srcObj), paths);
			}
			else {
				paths.push(createNode(srcObj.name, path.join('/', srcObj.dir, srcObj.base)));
			}

			return paths;

		}, [])
	});
};

function createDirectories(srcObj, paths, currPath, i, dirs) {

	var parentNode = paths.filter(function(item) { return item.name === currPath })[0],
		dirNode;

	if(!parentNode) {
		dirNode = createNode(currPath, path.join.apply(this, dirs.slice(0, i + 1)), true);
		paths.push(dirNode);
	}
	else {
		dirNode = parentNode;
	}

	if(i >= dirs.length - 1) {
		dirNode.paths.push(createNode(srcObj.name, path.join.apply(this, dirs.slice(0, i + 1).concat(srcObj.base))));
	}

	return dirNode.paths;
}

function createNode (name, url, parent) {

	var node = {
		name: name,
		label: formatStr(name),
		url: url
	};

	if (parent) {
		node.paths = [];
	}

	return node;
}

function convertPath (srcPath) {
	return path.normalize(srcPath).replace(/\\/g, '/');
}

function formatStr (str) {

	return str.trim().split(/-{1,2}| /).reduce(function (prevWord, currentWord, i) {
		return prevWord + (i == 0 ? '' : ' ') + currentWord[0].toUpperCase() + currentWord.slice(1);
	}, '');
}
