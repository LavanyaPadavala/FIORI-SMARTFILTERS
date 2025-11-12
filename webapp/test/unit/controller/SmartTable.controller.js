/*global QUnit*/

sap.ui.define([
	"antericinfo/smartable/project4/controller/SmartTable.controller"
], function (Controller) {
	"use strict";

	QUnit.module("SmartTable Controller");

	QUnit.test("I should test the SmartTable controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
