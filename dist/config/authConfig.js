"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)("app", () => ({
    domain: process.env.ISSUER_BASE_URL_DOMAIN,
    issuer: process.env.AUTH0_AUDIENCE
}));
//# sourceMappingURL=authConfig.js.map