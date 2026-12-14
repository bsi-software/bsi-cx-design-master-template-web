require("./styles.scss");

module.exports = {
    type: "template-element",
    elementId: "button-t97jpn",
    label: "Template Button",
    icon: "megaphone",
    file: require("./button.hbs"),
    contextFile: "context/button-context.json",
    templateParts: [
        {
            "partContextId": "button-udcg7a",
            "partId": "link",
            "label": "Button"
        },
        {
            "partContextId": "background-option-05e24c",
            "partId": "option",
            "label": "Hintergrund",
            "options": [
                {
                    "text": "Blau",
                    "value": "btn-bg-primary"
                },
                {
                    "text": "Orange",
                    "value": "btn-bg-secondary"
                }
            ]
        }
    ],
}