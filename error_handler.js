/*
        (C) Copyright 2026 JDT
        ===============================================================================
        when      who           why
        ===============================================================================
        20260610  kuboyasu      initial
*/
const vscode = require('vscode');

function show_error(msg,callback_if_yes) {
    vscode.window
    .showErrorMessage(msg, { modal: true }, "Yes", "No",)
    .then(answer => {
        if ("Yes" === answer) {
            callback_if_yes()
        }
    })
}

module.exports = {
	show_error
}
