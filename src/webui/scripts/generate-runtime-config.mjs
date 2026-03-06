import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");
const authConfigPath = path.join(publicDir, "auth-config.json");
const apiConfigPath = path.join(publicDir, "api-config.json");
const mode =
	process.argv.find((arg) => arg.startsWith("--mode="))?.split("=")[1] ??
	"build";

async function readJson(filePath) {
	try {
		const contents = await fs.readFile(filePath, "utf8");
		return JSON.parse(contents);
	} catch {
		return {};
	}
}

function getOriginFromUrl(value) {
	if (!value) {
		return undefined;
	}

	try {
		return new URL(value).origin;
	} catch {
		return undefined;
	}
}

function buildUrl(origin, pathname) {
	return new URL(pathname, `${origin}/`).toString();
}

function warnIfMissing(label, value) {
	if (!value) {
		console.warn(`[awscraft] Missing runtime config value for ${label}.`);
	}
}

async function main() {
	await fs.mkdir(publicDir, { recursive: true });

	const existingAuthConfig = await readJson(authConfigPath);
	const existingApiConfig = await readJson(apiConfigPath);
	const fallbackOrigin =
		mode === "local"
			? "http://localhost:3000"
			: (getOriginFromUrl(existingAuthConfig.redirect_uri) ??
				process.env.AWSCRAFT_WEBUI_ORIGIN ??
				"http://localhost:3000");
	const webUiOrigin =
		process.env.AWSCRAFT_WEBUI_ORIGIN ??
		getOriginFromUrl(existingAuthConfig.redirect_uri) ??
		fallbackOrigin;
	const authConfig = {
		authority:
			process.env.AWSCRAFT_AUTH_AUTHORITY ??
			existingAuthConfig.authority ??
			"",
		client_id:
			process.env.AWSCRAFT_AUTH_CLIENT_ID ??
			existingAuthConfig.client_id ??
			"",
		redirect_uri: buildUrl(webUiOrigin, "/callback"),
		post_logout_redirect_uri: buildUrl(webUiOrigin, "/logout"),
		response_type:
			process.env.AWSCRAFT_AUTH_RESPONSE_TYPE ??
			existingAuthConfig.response_type ??
			"code",
		scope:
			process.env.AWSCRAFT_AUTH_SCOPE ??
			existingAuthConfig.scope ??
			"email openid profile",
	};
	const apiConfig = {
		baseURL:
			process.env.AWSCRAFT_API_BASE_URL ??
			existingApiConfig.baseURL ??
			"",
	};

	warnIfMissing("authority", authConfig.authority);
	warnIfMissing("client_id", authConfig.client_id);
	warnIfMissing("baseURL", apiConfig.baseURL);

	await fs.writeFile(
		authConfigPath,
		`${JSON.stringify(authConfig, null, "\t")}\n`,
	);
	await fs.writeFile(
		apiConfigPath,
		`${JSON.stringify(apiConfig, null, "\t")}\n`,
	);

	console.log(`[awscraft] Runtime config generated for ${webUiOrigin}.`);
}

void main();
