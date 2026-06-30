'use strict';

module.exports = function(deploy) {

	function arrangeTasks () {

		return Array.prototype.slice.call(arguments).reduce(function (lastSet, currentSet) {
			return lastSet.concat(getTasks(currentSet));
		}, []);
	};

	function getTasks (tasks) {

		if (tasks.deploy || tasks.dev) return deploy ? tasks.deploy || [] : tasks.dev || [];
		else return tasks;
	};

	return {
		arrangeTasks: arrangeTasks,
		getTasks: getTasks
	};
};
