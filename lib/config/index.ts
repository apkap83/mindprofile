import { config as development } from "./development";
import { config as production } from "./production";

const config = process.env.NODE_ENV === "production" ? production : development;

export default config;
