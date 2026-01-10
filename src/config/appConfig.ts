import { registerAs } from "@nestjs/config";
export default registerAs('app',()=>({
port: parseInt(process.env.PORT ??" 8080" , 10),
host: process.env.HOST ?? '0.0.0.0',
env: process.env.NODE_ENV ?? 'development',
url:process.env.FRONTEND_URL
}))