import { registerAs } from "@nestjs/config";

export default registerAs("app", ()=>({
 domain: process.env.ISSUER_BASE_URL_DOMAIN,
 issuer: process.env.AUTH0_AUDIENCE
}))