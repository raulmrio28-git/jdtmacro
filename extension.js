/*
        (C) Copyright 2026 JDT
        ===============================================================================
        when      who           why
        ===============================================================================
        20260610  kuboyasu      initial
*/
const vscode = require('vscode');
const fs = require('fs');

const error_hdler = require('./error_handler');

const JdtMacroState =
{
	Normal: 0,
	WaitingF12: 1
};

var userconfig = "";

function OpenUserConfig() 
{
	const openPath = vscode.Uri.parse("untitled:" + userconfig);
	vscode.workspace.openTextDocument(openPath).then(doc => {
		vscode.window.showTextDocument(doc);
	});
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
	console.log('jdtmacro is started');

	userconfig =
      context.globalStorageUri && context.globalStorageUri.fsPath
        ? context.globalStorageUri.fsPath
        : context.globalStoragePath
	userconfig += "/config.json";

	console.log(userconfig)

	if (!fs.existsSync(userconfig)) {
		error_hdler.show_error("JDTMacro -> 此扩展找不到用户配置文件。单击Yes创建一个。", OpenUserConfig)
	}
}

function deactivate() {}

module.exports = {
	activate,
	deactivate
}
