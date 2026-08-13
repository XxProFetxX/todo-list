"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsValidDueDate = IsValidDueDate;
const class_validator_1 = require("class-validator");
function IsValidDueDate(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isValidDueDate',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            validator: {
                validate(value) {
                    return typeof value === 'string' && (0, class_validator_1.isISO8601)(value, { strict: true }) && !Number.isNaN(Date.parse(value));
                },
                defaultMessage() {
                    return 'dueDate must be a valid ISO 8601 date string';
                },
            },
        });
    };
}
//# sourceMappingURL=is-valid-due-date.decorator.js.map