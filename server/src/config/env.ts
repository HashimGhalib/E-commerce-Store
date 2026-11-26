import { config } from "dotenv";

config();


function requireEnv(name: string): string {
    const value = process.env[name];

    if (!value || value.trim() === "") {
        throw new Error(
            `Environment variable "${name}" is not set.`
        );
    }

    return value;
}

const env = () => <{
    NODE_ENV: string;
    PORT: number;
    MONGODB_URI: string;
    CLIENT_URL: string;
}>({
    NODE_ENV: process.env.NODE_ENV ?? "development",

    PORT: Number(process.env.PORT ?? 5000),

    MONGODB_URI: requireEnv("MONGODB_URI"),

    CLIENT_URL: process.env.CLIENT_URL ?? "http://localhost:3000",
});

export default env;

