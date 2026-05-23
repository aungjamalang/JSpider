const scanBtn = document.getElementById("scanBtn");
const urlInput = document.getElementById("urlInput");
const results = document.getElementById("results");
const status = document.getElementById("status");
const exportActions = document.getElementById("actions");
const exportTxt = document.getElementById("exportTxt");
const exportJson = document.getElementById("exportJson");

const allResults = [];
const scannedJs = new Set(); // avoid duplicate scans across sources
console.log("%c🕷️ JSpider V2.0 Initialized", "color: #0dcaf0; font-weight: bold; font-size: 1.2rem;");

const sensitivePaths = [
  // 🌐 Standard .well-known files
  '/.well-known/security.txt',
  '/.well-known/assetlinks.json',
  '/.well-known/apple-app-site-association',
  '/.well-known/openid-configuration',
  '/.well-known/oauth-authorization-server',
  '/.well-known/jwks.json',
  '/.well-known/jwks',
  '/.well-known/change-password',
  '/.well-known/dnt-policy.txt',
  '/.well-known/privacy-policy.txt',
  '/.well-known/terms-of-service.txt',
  '/.well-known/gpc.json',
  '/.well-known/webfinger',
  '/.well-known/ai-plugin.json',
  '/.well-known/csaf/provider-metadata.json',
  '/.well-known/nodeinfo',
  '/.well-known/trust.txt',
  '/.well-known/recovery',
  '/.well-known/host-meta',
  '/.well-known/apple-developer-merchantid-domain-association',
  '/.well-known/microsoft-identity-association.json',
  '/.well-known/pay',
  '/.well-known/acme-challenge',
  '/.well-known/smart-app-banner',
  '/.well-known/matrix/client',
  '/.well-known/matrix/server',
  '/.well-known/did.json',
  '/.well-known/stellar.toml',
  '/.well-known/mta-sts.txt',
  '/.well-known/bugbounty',
  '/.well-known/humans.txt',

  // 🧭 Common metadata & index files
  '/robots.txt',
  '/humans.txt',
  '/sitemap.xml',
  '/sitemap_index.xml',
  '/manifest.json',
  '/ads.txt',
  '/app-ads.txt',
  '/crossdomain.xml',
  '/security.txt',
  '/server-status',
  '/server-info',
  '/status',
  '/health',
  '/healthcheck',
  '/ping',
  '/ready',
  '/live',

  // 🗂️ Version Control & Source Code
  '/.git',
  '/.git/config',
  '/.git/HEAD',
  '/.git/index',
  '/.git/logs/HEAD',
  '/.gitignore',
  '/.gitconfig',
  '/.gitmodules',
  '/.git-credentials',
  '/.svn/entries',
  '/.svn/wc.db',
  '/.hg/requires',
  '/.bzr/branch/branch.conf',
  '/CVS/Root',
  '/CVS/Entries',

  // 💾 Backups & Database Files
  '/backup.sql',
  '/backup.sql.gz',
  '/backup.zip',
  '/backup.tar.gz',
  '/backup.7z',
  '/backup.bak',
  '/backup.old',
  '/backup.rar',
  '/db.sql',
  '/db.sql.gz',
  '/dump.sql',
  '/database.sql',
  '/db_backup.sql',
  '/mysql.sql',
  '/mysqldump.sql',
  '/site.sql',
  '/data.sql',
  '/1.sql',
  '/1.sql.gz',
  '/2.sql',
  '/latest.sql',
  '/dbdump.sql',
  '/sqldump.sql',
  '/export.sql',
  '/backup-db.sql',
  '/database_backup.sql',
  '/www.sql',
  '/backup/',
  '/backups/',
  '/.backup',
  '/old/',
  '/old.zip',
  '/temp/',
  '/tmp/',
  '/site.zip',
  '/site.tar',
  '/site.tar.gz',
  '/www.zip',
  '/www.tar.gz',
  '/public.zip',
  '/public.tar.gz',
  '/public_html.zip',
  '/web.zip',
  '/web.tar.gz',
  '/website.zip',
  '/httpdocs.zip',
  '/html.zip',

  // 🔑 Configuration & Environment Files
  '/.env',
  '/.env.local',
  '/.env.production',
  '/.env.production.local',
  '/.env.dev',
  '/.env.development',
  '/.env.development.local',
  '/.env.staging',
  '/.env.backup',
  '/.env.old',
  '/.env.save',
  '/.env.example',
  '/.env.php',
  '/env',
  '/env.sample',
  '/example.env',
  '/config',
  '/config.json',
  '/config.php',
  '/config.yml',
  '/config.yaml',
  '/config.inc.php',
  '/config.inc',
  '/config.php.bak',
  '/configuration.php',
  '/configuration.php-dist',
  '/settings.php',
  '/settings.json',
  '/settings.py',
  '/local_settings.py',
  '/app/config/parameters.yml',
  '/application/config/database.php',
  '/api/config',
  '/web.config',
  '/Web.config',
  '/wp-config.php',
  '/wp-config.php.bak',
  '/wp-config.old',
  '/db.php',
  '/database.php',
  '/database.yml',
  '/appsettings.json',
  '/appsettings.production.json',
  '/appsettings.Development.json',
  '/secrets.yml',
  '/credentials.json',
  '/config/database.yml',
  '/config/secrets.yml',
  '/config/master.key',
  '/config/credentials.yml.enc',
  '/php.ini',
  '/.user.ini',
  '/php-fpm.conf',

  // 🚨 CRITICAL - API Keys & Secrets
  '/sftp-config.json',
  '/ftpsync.settings',
  '/.ftpconfig',
  '/deployment-config.json',
  '/.vscode/sftp.json',
  '/privatekey.pem',
  '/server.key',
  '/server.crt',
  '/cert.pem',
  '/key.pem',
  '/ssl/private.key',
  '/.pgpass',
  '/.netrc',
  '/token.txt',
  '/access_token',
  '/api_key.txt',
  '/api-keys.txt',
  '/auth.json',
  '/oauth.json',
  '/client_secret.json',
  '/firebase-adminsdk.json',
  '/.google_authenticator',
  '/2fa-recovery-codes.txt',
  '/backup-codes.txt',
  '/proftpdpasswd',
  '/.my.cnf',
  '/mysql_history',
  '/.psql_history',

  // 🔐 Cloud Provider Credentials
  '/.aws/credentials',
  '/.aws/config',
  '/credentials',
  '/service-account-key.json',
  '/.azure/credentials',
  '/.azure-credentials',
  '/.config/gcloud/credentials.db',
  '/gcp-key.json',
  '/firebase-config.json',
  '/.s3cfg',
  '/.rclone.conf',
  '/rclone.conf',
  '/.boto',
  '/s3.yml',
  '/.kube/config',
  '/kubeconfig',
  '/.docker/config.json',
  '/aws.json',
  '/google-services.json',
  '/GoogleService-Info.plist',

  // 🐳 Docker & Container Files
  '/Dockerfile',
  '/docker-compose.yml',
  '/docker-compose.yaml',
  '/.dockerignore',
  '/.docker/',
  '/docker-compose.override.yml',
  '/docker-compose.prod.yml',

  // 📦 Package Manager Files
  '/package.json',
  '/package-lock.json',
  '/yarn.lock',
  '/composer.json',
  '/composer.lock',
  '/Gemfile',
  '/Gemfile.lock',
  '/Pipfile',
  '/Pipfile.lock',
  '/requirements.txt',
  '/pom.xml',
  '/build.gradle',
  '/go.mod',
  '/go.sum',
  '/.npmrc',
  '/.yarnrc',
  '/pnpm-lock.yaml',

  // 📝 Log Files
  '/error_log',
  '/error.log',
  '/errors.log',
  '/access.log',
  '/access_log',
  '/debug.log',
  '/production.log',
  '/app.log',
  '/application.log',
  '/server.log',
  '/npm-debug.log',
  '/yarn-error.log',
  '/php_errors.log',
  '/laravel.log',
  '/storage/logs/laravel.log',
  '/storage/logs/',
  '/log/development.log',
  '/log/production.log',
  '/logs/error.log',
  '/var/log/',

  // 🔧 Server & Application Info
  '/phpinfo.php',
  '/info.php',
  '/test.php',
  '/php.php',
  '/version',
  '/version.txt',
  '/version.json',
  '/VERSION',
  '/CHANGELOG.md',
  '/CHANGELOG.txt',
  '/api/version',
  '/api/info',
  '/api/v1/info',
  '/api/swagger.json',
  '/api/swagger.yaml',
  '/api/swagger',
  '/api/docs',
  '/api.json',
  '/api.yaml',
  '/api/openapi.json',
  '/api-docs',
  '/swagger.json',
  '/swagger.yaml',
  '/swagger-ui.html',
  '/v2/api-docs',
  '/openapi.json',
  '/openapi.yaml',
  '/redoc',
  '/docs.json',
  '/schema.json',
  '/wsdl',
  '/wadl',

  // 🎯 GraphQL Endpoints
  '/graphql',
  '/graphiql',
  '/playground',
  '/api/graphql',
  '/__graphql',
  '/graphql/console',
  '/v1/graphql',
  '/graphql/v1',
  '/query',
  '/graphql?query={__schema{types{name}}}',

  // 🛡️ Admin & Control Panels
  '/admin',
  '/admin/',
  '/admin/login',
  '/administrator',
  '/admin.php',
  '/admin/index.php',
  '/admin/config.php',
  '/wp-admin/',
  '/phpmyadmin/',
  '/phpmyadmin/index.php',
  '/pma/',
  '/mysql/',
  '/dbadmin/',
  '/adminer.php',
  '/adminer/',
  '/cpanel',
  '/cPanel',
  '/plesk',
  '/webadmin',
  '/controlpanel',
  '/management',
  '/manage',
  '/console',
  '/dashboard',
  '/portal',

  // 📊 Monitoring & Metrics
  '/metrics',
  '/actuator',
  '/actuator/health',
  '/actuator/env',
  '/actuator/metrics',
  '/actuator/mappings',
  '/actuator/configprops',
  '/actuator/dump',
  '/actuator/heapdump',
  '/actuator/trace',
  '/actuator/logfile',
  '/jolokia',
  '/hawtio',
  '/prometheus',
  '/debug/pprof',
  '/debug/vars',
  '/_stats',
  '/_status',
  '/_health',

  // 🗄️ Directory Listings & Indexes
  '/uploads/',
  '/images/',
  '/files/',
  '/download/',
  '/downloads/',
  '/media/',
  '/assets/',
  '/static/',
  '/public/',
  '/storage/',
  '/data/',
  '/documents/',
  '/attachments/',

  // 🧪 Test & Development Files
  '/test',
  '/test.php',
  '/test.html',
  '/testing',
  '/dev',
  '/development',
  '/debug',
  '/demo',
  '/example',
  '/examples',
  '/sample',
  '/samples',
  '/temp.php',
  '/tmp.php',
  '/1.php',
  '/shell.php',
  '/upload.php',

  // 📄 Documentation & README
  '/readme.md',
  '/README.md',
  '/README.txt',
  '/README',
  '/license',
  '/LICENSE',
  '/LICENSE.txt',
  '/INSTALL.txt',
  '/INSTALL.md',
  '/CONTRIBUTING.md',
  '/docs/',
  '/documentation/',
  '/help/',

  // 🌍 CMS Specific (WordPress, Joomla, Drupal)
  '/wp-config.php',
  '/wp-content/debug.log',
  '/wp-json/wp/v2/users',
  '/wp-includes/',
  '/xmlrpc.php',
  '/wp-login.php',
  '/license.txt',
  '/readme.html',
  '/configuration.php',
  '/administrator/manifests/files/joomla.xml',
  '/user/login',
  '/install.php',
  '/install/',
  '/setup/',
  '/sites/default/settings.php',
  '/app/etc/local.xml',
  '/app/etc/env.php',
  '/.maintenance',

  // 🔍 Miscellaneous Sensitive Files
  '/favicon.ico',
  '/.htaccess',
  '/.htpasswd',
  '/Thumbs.db',
  '/.bashrc',
  '/.bash_history',
  '/.bash_profile',
  '/.ssh/id_rsa',
  '/.ssh/id_dsa',
  '/.ssh/id_ecdsa',
  '/.ssh/id_ed25519',
  '/.ssh/known_hosts',
  '/.ssh/authorized_keys',
  '/id_rsa',
  '/id_rsa.pub',
  '/id_dsa',
  '/privatekey',
  '/mykey.pem',
  '/prod.key',
  '/production.key',
  '/staging.key',
  '/.DS_Store',
  '/.idea/',
  '/.vscode/',
  '/nbproject/',
  '/.project',
  '/.classpath',
  '/.settings/',

  // 🔓 Common Vulnerable Endpoints
  '/cgi-bin/',
  '/index.php.bak',
  '/.listing',
  '/.perf',
  '/core',
  '/.core',
  '/WEB-INF/web.xml',
  '/META-INF/MANIFEST.MF',

  // 🏗️ CI/CD & Infrastructure as Code
  '/.travis.yml',
  '/.gitlab-ci.yml',
  '/gitlab-ci.yml',
  '/.circleci/config.yml',
  '/Jenkinsfile',
  '/.drone.yml',
  '/.github/workflows/',
  '/azure-pipelines.yml',
  '/bitbucket-pipelines.yml',
  '/cloudbuild.yaml',
  '/buildspec.yml',
  '/wercker.yml',
  '/appveyor.yml',
  '/codefresh.yml',
  '/terraform.tfstate',
  '/terraform.tfstate.backup',
  '/terraform.tfvars',
  '/.terraform/',
  '/ansible.cfg',
  '/inventory.ini',
  '/hosts.yml',
  '/playbook.yml',
  '/Vagrantfile',
  '/ansible/hosts',
  '/pulumi.yaml',
  '/cloudformation.json',
  '/cloudformation.yaml',

  // 🎫 Authentication & Session
  '/api/auth/config',
  '/oauth/token',
  '/token',
  '/oauth2/token',
  '/login.json',
  '/jwks',
  '/auth/jwks',
  '/auth/realms/master/.well-known/openid-configuration',
  '/session.txt',
  '/sess_*',
  '/redis.conf',
  '/memcached.conf',
  '/.redis',

  // 🔍 Source Maps (leak source code)
  '/main.js.map',
  '/app.js.map',
  '/bundle.js.map',
  '/vendor.js.map',
  '/index.js.map',
  '/app.css.map',

  // 📱 Mobile & App Configs
  '/app.json',
  '/eas.json',
  '/config.codekit',
  '/sftp.json',

  // 🔧 Framework Specific
  '/bootstrap.php',
  '/autoload.php',
  '/vendor/autoload.php',
  '/application.properties',
  '/application.yml',

  // 💀 Shell & Backdoors (common names)
  '/c99.php',
  '/r57.php',
  '/webshell.php',
  '/backdoor.php',
  '/cmd.php',
  '/uploader.php',
  '/up.php',
  '/ajax.php',

  // 🔐 SAML & SSO
  '/saml/metadata',
  '/simplesaml/',
  '/sso/metadata',
  '/FederationMetadata/2007-06/FederationMetadata.xml',

  // 📧 Email & SMTP
  '/email.txt',
  '/smtp.txt',
  '/mail.php',
  '/sendmail.php',
  '/mailer.php',
  '/mailconfig.json',

  // 📊 Analytics & Tracking
  '/analytics.js',
  '/_tracking',
  '/tracking.js',
  '/pixel',

  // 🔎 Information Disclosure (.NET, Symfony, Laravel)
  '/elmah.axd',
  '/trace.axd',
  '/glimpse.axd',
  '/_profiler',
  '/_profiler/phpinfo',
  '/telescope',
  '/horizon/dashboard',
  '/__webpack_hmr',

  // 🌐 CDN & Asset Configs
  '/cdn.yml',
  '/cdn.json',
  '/s3_website.yml',

  // 🎯 API Discovery
  '/api/health',
  '/api/debug',
  '/api/settings',
  '/api/users',
  '/api/v1/users',
  '/api/admin',
  '/rest/api/2/serverInfo',
  '/api/now/table/sys_user',

  // 🛡️ Bug Bounty & Security
  '/bugbounty',
  '/security',
  '/responsible-disclosure',
  '/hall-of-fame',
];

const normalizeUrl = (url) => {
  try {
    const u = new URL(url);
    // Preserving trailing slashes for directory fidelity
    return u.origin + u.pathname + u.search;
  } catch (e) { console.warn('normalizeUrl failed:', url, e); return url; }
};

// Helper to ensure base URL is treated as a directory for relative path resolution
const directoryfyUrl = (url) => {
  if (url.endsWith('/')) return url;
  try {
    const urlObj = new URL(url);
    const lastPart = urlObj.pathname.split('/').pop() || "";
    // If the last part has no extension, treat it as a directory
    if (!lastPart.includes('.')) {
      return url + '/';
    }
  } catch (e) { console.warn('directoryfyUrl failed:', url, e); }
  return url;
};

const proxyUrl = (url) => {
  const base = localStorage.getItem('jspider_proxy_url') || 'https://aged-unit-e2e8.iamshafayat.workers.dev/?url=';
  return `${base}${encodeURIComponent(url)}`;
};

function getRequestDelay() {
  const saved = localStorage.getItem('jspider_request_delay');
  return saved !== null ? parseInt(saved, 10) : 50;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000, externalSignal = null) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) { clearTimeout(timeoutId); controller.abort(); }
    else externalSignal.addEventListener('abort', onExternalAbort);
  }
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timeoutId);
    if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
  }
}

async function asyncPool(concurrency, items, iteratorFn) {
  const executing = new Set();
  for (const item of items) {
    const p = Promise.resolve().then(() => iteratorFn(item));
    executing.add(p);
    const clean = () => executing.delete(p);
    p.then(clean, clean);
    if (executing.size >= concurrency) {
      await Promise.race(executing);
    }
  }
  await Promise.allSettled([...executing]);
}

const endpointRegex = new RegExp(
  `(?:"|')((?:[a-zA-Z]{1,10}:\\/\\/|\\/\\/)[^"']*?|(?:\\/|\\.\\/|\\.\\.\\/)[^"'\\s<>]+|[a-zA-Z0-9_\\-/]+\\.[a-z]{1,5}(?:\\?[^"'\\s]*)?)(?:"|')`,
  "g"
);

// Advanced Secret Detection Patterns
const secretPatterns = [
  { name: "AWS Key", regex: /AKIA[0-9A-Z]{16}/g, confidence: "high", validate: (val) => val.length === 20 },
  { name: "Google API", regex: /AIza[0-9A-Za-z\-_]{35}/g, confidence: "medium" },
  { name: "Stripe Live", regex: /sk_live_[0-9a-zA-Z]{24,}/g, confidence: "high" },
  { name: "GitHub PAT", regex: /ghp_[0-9a-zA-Z]{36}/g, confidence: "high" },
  { name: "Slack Token", regex: /xox[baprs]-[0-9a-zA-Z\-]{10,48}/g, confidence: "medium" },
  { name: "JWT", regex: /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+/g, confidence: "medium", validate: (val, ctx) => {
    const lower = ctx.toLowerCase();
    if (lower.includes("example") || lower.includes("test") || lower.includes("sample") || lower.includes("documentation")) return false;
    return true;
  }},
  { name: "Private Key", regex: /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/g, confidence: "high" },
  { name: "MongoDB", regex: /mongodb(?:\+srv)?:\/\/[^\s"\'<>]+/g, confidence: "medium", validate: (val) => {
    const lower = val.toLowerCase();
    if (lower.includes("localhost") || lower.includes("127.0.0.1") || lower.includes("example.com")) return false;
    if (/[:@](?:password|xxx|\*{4}|changeme|<password>)[@/]/i.test(val)) return false;
    return true;
  }},
  { name: "PostgreSQL", regex: /postgres(?:ql)?:\/\/[^\s"\'<>]+/g, confidence: "medium", validate: (val) => {
    const lower = val.toLowerCase();
    if (lower.includes("localhost") || lower.includes("127.0.0.1") || lower.includes("example.com")) return false;
    if (/[:@](?:password|xxx|\*{4}|changeme|<password>)[@/]/i.test(val)) return false;
    return true;
  }},
  { name: "Algolia Admin API Key", regex: /algolia.{0,32}([a-z0-9]{32})\b/gi, confidence: "medium", validate: (val) => /^[a-z0-9]{32}$/i.test(val) },
  { name: "Algolia Application ID", regex: /algolia.{0,16}([A-Z0-9]{10})\b/gi, confidence: "medium", validate: (val) => /^[A-Z0-9]{10}$/.test(val) },
  { name: "Cloudflare API Token", regex: /cloudflare.{0,32}(?:secret|private|access|key|token).{0,32}([a-z0-9_-]{38,42})\b/gi, confidence: "medium" },
  { name: "Cloudflare Service Key", regex: /(?:cloudflare|x-auth-user-service-key).{0,64}(v1\.0-[a-z0-9._-]{160,})\b/gi, confidence: "medium" },
  { name: "MySQL URI with Credentials", regex: /mysql:\/\/[a-z0-9._%+\-]+:[^\s:@]+@(?:\[[0-9a-f:.]+\]|[a-z0-9.-]+)(?::\d{2,5})?(?:\/[^\s"\'?:]+)?(?:\?[^\s"\']*)?/g, confidence: "medium", validate: (val) => {
    const lower = val.toLowerCase();
    if (lower.includes("localhost") || lower.includes("127.0.0.1") || lower.includes("example.com")) return false;
    if (/[:@](?:password|xxx|\*{4}|changeme|<password>)[@/]/i.test(val)) return false;
    return true;
  }},
  { name: "Segment Public API Token", regex: /\bsgp_[A-Z0-9_-]{60,70}\b/g, confidence: "high" },
  { name: "Segment API Key", regex: /(?:segment|sgmt).{0,16}(?:secret|private|access|key|token).{0,16}([A-Z0-9_-]{40,50}\.[A-Z0-9_-]{40,50})/gi, confidence: "medium" },
  { name: "Facebook App ID", regex: /(?:facebook|fb).{0,8}(?:app|application).{0,16}(\d{15})\b/gi, confidence: "medium" },
  { name: "Facebook Secret Key", regex: /(?:facebook|fb).{0,32}(?:api|app|application|client|consumer|secret|key).{0,32}([a-z0-9]{32})\b/gi, confidence: "medium" },
  { name: "Facebook Access Token", regex: /EAACEdEose0cBA[A-Z0-9]{20,}\b/g, confidence: "high" },
  { name: "Google OAuth2 Access Token", regex: /\bya29\.[a-z0-9_-]{30,}\b/g, confidence: "high" },
  { name: "Slack Webhook", regex: /https:\/\/hooks\.slack\.com\/services\/[A-Z0-9]+\/[A-Z0-9]+\/[A-Za-z0-9]+/g, confidence: "medium" },
  { name: "Discord Webhook", regex: /https:\/\/discord(?:app)?\.com\/api\/webhooks\/[0-9]+\/[A-Za-z0-9_-]+/g, confidence: "medium" },
  { name: "Azure Storage Key", regex: /DefaultEndpointsProtocol=https;AccountName=[^;]+;AccountKey=[A-Za-z0-9+/=]{88}/g, confidence: "high" },
  { name: "Digital Ocean Token", regex: /dop_v1_[a-f0-9]{64}/g, confidence: "high" },
  { name: "GitLab PAT", regex: /glpat-[0-9a-zA-Z\-_]{20}/g, confidence: "high" },
  { name: "GitHub App Token", regex: /ghs_[0-9a-zA-Z]{36}/g, confidence: "high" },
  { name: "Stripe Test Key", regex: /sk_test_[0-9a-zA-Z]{24,}/g, confidence: "high" },
  { name: "Square Access Token", regex: /sq0atp-[0-9A-Za-z\-_]{22}/g, confidence: "high" },
  { name: "Redis URI", regex: /redis(?:s)?:\/\/[^\s"'<>]+/g, confidence: "medium", validate: (val) => {
    const lower = val.toLowerCase();
    if (lower.includes("localhost") || lower.includes("127.0.0.1") || lower.includes("example.com")) return false;
    if (/[:@](?:password|xxx|\*{4}|changeme|<password>)[@/]/i.test(val)) return false;
    return true;
  }},
  { name: "Supabase Key", regex: /sbp_[a-z0-9]{40}/g, confidence: "high" },
  { name: "NPM Token", regex: /npm_[a-zA-Z0-9]{36}/g, confidence: "high" },
  { name: "Firebase DB URL", regex: /https:\/\/[a-z0-9\-]+\.firebaseio\.com/g, confidence: "medium" },
  // New patterns
  { name: "Twilio API Key", regex: /SK[0-9a-fA-F]{32}/g, confidence: "high" },
  { name: "Twilio Account SID", regex: /AC[0-9a-fA-F]{32}/g, confidence: "high" },
  { name: "Mailgun API Key", regex: /key-[0-9a-zA-Z]{32}/g, confidence: "medium" },
  { name: "SendGrid API Key", regex: /SG\.[a-zA-Z0-9_-]{22}\.[a-zA-Z0-9_-]{43}/g, confidence: "high" },
  { name: "Shopify Token", regex: /shpat_[a-fA-F0-9]{32}/g, confidence: "high" },
  { name: "Shopify Shared Secret", regex: /shpss_[a-fA-F0-9]{32}/g, confidence: "high" },
  { name: "Datadog API Key", regex: /ddapi_[a-zA-Z0-9]{40}/g, confidence: "high" },
  { name: "Vault Token", regex: /hvs\.[a-zA-Z0-9_-]{24,}/g, confidence: "high" },
  { name: "Linear API Key", regex: /lin_api_[a-zA-Z0-9]{40}/g, confidence: "high" },
  { name: "OpenAI API Key", regex: /sk-(?!ant-|live_|test_)[a-zA-Z0-9]{48}/g, confidence: "high" },
  { name: "Anthropic API Key", regex: /sk-ant-[a-zA-Z0-9_-]{90,}/g, confidence: "high" },
  { name: "Vercel Token", regex: /vercel_[a-zA-Z0-9]{24}/g, confidence: "high" },
  { name: "Mapbox Token", regex: /pk\.[a-zA-Z0-9]{60,}\.[a-zA-Z0-9_-]{20,}/g, confidence: "high" },
  { name: "Telegram Bot Token", regex: /\b[0-9]{8,10}:[a-zA-Z0-9_-]{35}/g, confidence: "medium" },
  { name: "PayPal Braintree Token", regex: /access_token\$production\$[0-9a-z]{16}\$[0-9a-f]{32}/g, confidence: "high" },
  { name: "Dynatrace Token", regex: /dt0c01\.[a-zA-Z0-9]{24}\.[a-z0-9]{64}/g, confidence: "high" }
];

// Fast-Path Check: Only run detailed regexes if one of these keywords is present
const secretTrigger = /AKIA|AIza|sk_live|ghp_|xox[baprs]|eyJ|-----BEGIN|mongodb|postgres|postgresql|algolia|cloudflare|mysql|sgp_|segment|sgmt|facebook|fb|ya29|hooks\.slack\.com|discord\.com\/api\/webhooks|DefaultEndpointsProtocol|dop_v1_|glpat-|ghs_|sk_test_|sq0atp-|redis|sbp_|npm_|firebaseio|SK[0-9a-f]|AC[0-9a-f]|key-[0-9a-z]|SG\.|shpat_|shpss_|ddapi_|hvs\.|lin_api_|sk-[a-zA-Z0-9]|sk-ant-|vercel_|pk\.|dt0c01|access_token\$production|\d{8,10}:/i;

const blockedSecretKeywords = [
  "defaultNumberingSystem", "defaultOutputCalendar", "twoDigitCutoffYear",
  "module.exports", "prototype", "constructor", "__proto__",
  "invalidExplanation", "DATE_MED", "TIME_WITH", "DATETIME_", "TIME_24"
];

const placeholderValueKeywords = ['example', 'placeholder', 'sample', 'dummy', 'fake', 'your_', 'xxx', 'TODO', 'CHANGEME', 'INSERT', 'REPLACE'];
const placeholderContextKeywords = ['example', 'placeholder', 'test', 'sample', 'dummy', 'fake', 'your_', 'xxx', 'TODO', 'CHANGEME', 'INSERT', 'REPLACE'];

// BLOCK garbage resource extensions
const excludedExtensions = [
  ".woff", ".woff2", ".ttf", ".otf", ".eot", ".sfnt",
  ".png", ".jpg", ".jpeg", ".svg", ".gif", ".ico", ".webp", ".bmp", ".apng", ".tif", ".tiff",
  ".css", ".less", ".sass",
  ".map",
  ".mp4", ".m4v", ".webm", ".mp3", ".wav", ".ogg", ".flac",
  ".xls", ".xlsx", ".csv", ".rtf",
  ".apk", ".ipa", ".dmg", ".bin", ".jar", ".class",
  ".swf", ".log", ".tmp", ".old", ".drag", ".brush", ".zoom", ".time", ".name", ".width", ".calcs"
];

// BLOCK garbage/tracker domains
const externalDomainsToIgnore = [
  "facebook.com", "instagram.com", "twitter.com", "tiktok.com", "linkedin.com",
  "youtube.com", "vimeo.com", "pinterest.com", "cdn.jsdelivr.net", "cdnjs.cloudflare.com",
  "unpkg.com", "bootstrapcdn.com", "maxcdn.bootstrapcdn.com",
  "fonts.googleapis.com", "fonts.gstatic.com",
  "gstatic.com", "google.com", "googleapis.com",
  "googletagmanager.com", "googlesyndication.com", "google-analytics.com", "gtag/js",
  "doubleclick.net", "cookielaw.org", "cdn.adobedtm.com", "scene7.com", "w3.org",
  "akamaihd.net", "brightcove.net", "vidyard.com", "wistia.com",
  "newrelic.com", "datadoghq.com", "cloudflareinsights.com",
  "optimizely.com", "hotjar.com", "segment.com", "intercom.io",
  "salesforce.com", "liveperson.net", "zendesk.com", "helix-rum-js",
  "sentry.io", "mixpanel.com", "disqus.com", "addthis.com", "sharethis.com", "criteo.com",
  "tracking.", "pixel.", "collect.", "recaptcha.net", "lazcdn.com", "alicdn.com"
];

// BLOCK garbage prefixes like markup://, js://, aura://
const disallowedPrefixes = [
  "js://", "markup://", "aura://", "java://", "css://",
  "object://", "text://", "xml://", "apex://", "apexclass://",
  "resource://", "data://", "mailto:", "tel:", "blob:", "file://",
  "intent://", "chrome-extension://", "about:", "chrome://"
];

const stopScanBtn = document.getElementById("stopScanBtn");

// Global State
const state = {
  scanned: 0,
  endpoints: new Set(),
  secrets: new Set(),
  files: new Set(),
  parameters: new Set(),
  allData: [], // { source, type, value, line, confidence }
  scannedUrls: new Set(),
  probedDomains: new Set(),
  isScanning: false,
  isCrawlerStopped: false
};

const updateStats = () => {
  document.getElementById("stat-scanned").innerText = state.scanned;
  document.getElementById("stat-endpoints").innerText = state.endpoints.size;
  document.getElementById("stat-secrets").innerText = state.secrets.size;
  document.getElementById("stat-files").innerText = state.files.size;
  document.getElementById("stat-parameters").innerText = state.parameters.size;
  updateTabBadges();
};

const addResult = (source, type, value, line = 0, confidence = null) => {
  // Deduplicate same value at same line in same source ONLY if type is also the same
  if (state.allData.some(d => d.source === source && d.value === value && d.line === line && d.type === type)) return;

  state.allData.push({ source, type, value, line, confidence });
  if (type === "endpoint") state.endpoints.add(value);
  if (type === "secret") state.secrets.add(value);
  if (type === "file") state.files.add(value);
  if (type === "parameter") state.parameters.add(value);
  updateStats();
};

const setProgress = (percent) => {
  const p = Math.round(percent);
  document.getElementById("progress-bar").style.width = `${p}%`;
  const textEl = document.getElementById("progress-percent");
  if (textEl) textEl.innerText = `${p}%`;
};

const startScan = async (maxDepth) => {
  let siteUrl = urlInput.value.trim();
  if (!siteUrl) return alert("Enter a valid URL");
  if (!/^https?:\/\//i.test(siteUrl)) siteUrl = "https://" + siteUrl;
  siteUrl = normalizeUrl(siteUrl);

  state.isScanning = true;
  state.scanned = 0;
  state.endpoints.clear();
  state.secrets.clear();
  state.files.clear();
  state.parameters.clear();
  state.allData = [];
  state.scannedUrls.clear();
  scannedJs.clear(); // Reset JS scan cache
  updateStats();

  results.innerHTML = "";
  scanBtn.style.display = "none";
  document.getElementById("fullScanBtn").style.display = "none";
  stopScanBtn.style.display = "inline-block";
  stopScanBtn.disabled = false;
  state.isCrawlerStopped = false;

  document.getElementById("progress-container").style.display = "block";
  document.getElementById("filter-section").style.display = "none";
  exportActions.style.display = "none";
  status.innerText = maxDepth === 0 ? "Scanning single page..." : "Starting full recursive scan...";
  setProgress(5);

  try {
    await recursiveScan(siteUrl, maxDepth);
    if (!state.isCrawlerStopped) {
      status.innerText = "Scan complete!";
    } else {
      status.innerText = "Scan stopped manually.";
    }
    setProgress(100);
    document.getElementById("filter-section").style.display = "block";
    exportActions.style.display = "flex";
    renderResults();
    saveScanHistory(siteUrl);
  } catch (e) {
    console.error(e);
    if (!state.isCrawlerStopped) {
      status.innerText = "Scan failed. Check console.";
    }
  }
  state.isScanning = false;
  scanBtn.style.display = "inline-block";
  scanBtn.disabled = false;
  document.getElementById("fullScanBtn").style.display = "inline-block";
  document.getElementById("fullScanBtn").disabled = false;
  stopScanBtn.style.display = "none";
};

stopScanBtn.addEventListener("click", () => {
  state.isCrawlerStopped = true;
  stopScanBtn.disabled = true;
  status.innerText = "Stopping scan... Finishing current requests.";
});

scanBtn.addEventListener("click", () => startScan(0));
document.getElementById("fullScanBtn").addEventListener("click", () => startScan(1));

async function recursiveScan(url, maxDepth, currentDepth = 0, targetHost = null) {
  if (state.isCrawlerStopped) return;
  const normUrl = normalizeUrl(url);
  try {
    const currentUrlObj = new URL(normUrl);
    if (!targetHost) targetHost = currentUrlObj.hostname;

    if (currentUrlObj.hostname !== targetHost && !currentUrlObj.hostname.endsWith("." + targetHost)) {
      return;
    }

    if (currentDepth > maxDepth || state.scannedUrls.has(normUrl)) return;
    state.scannedUrls.add(normUrl);
    state.scanned++;
    updateStats();

    status.innerText = `Scanning: ${normUrl}`;
    setProgress(Math.min(95, (state.scanned / 15) * 100));

    const res = await fetchWithTimeout(proxyUrl(normUrl));
    if (!res.ok) return;
    const content = await res.text();

    // Extract data with line numbers
    const foundEndpoints = extractEndpointsWithLines(content);
    const foundSecrets = extractSecretsWithLines(content);
    const foundFiles = extractFilesWithLines(content);

    foundEndpoints.forEach(e => {
      addResult(normUrl, "endpoint", e.value, e.line);
      // Sync - if endpoint looks like a file, add it to files tab too
      if (isInterestingFile(e.value)) {
        addResult(normUrl, "file", e.value, e.line);
      }
      // Parameter Discovery (Full endpoint with query)
      if (e.value.includes("?")) {
        addResult(normUrl, "parameter", e.value, e.line);
      }
    });

    foundSecrets.forEach(s => addResult(normUrl, "secret", s.value, s.line, s.confidence));

    foundFiles.forEach(f => {
      addResult(normUrl, "file", f.value, f.line);
    });

    // Discover more links/scripts
    const links = extractInternalLinks(content, normUrl);
    const scripts = extractScriptUrls(content, normUrl);

    for (const script of scripts) {
      if (state.isCrawlerStopped) break;
      await recursiveScan(script, maxDepth, currentDepth, targetHost);
    }

    if (currentDepth < maxDepth) {
      for (const link of links) {
        if (state.isCrawlerStopped) break;
        await recursiveScan(link, maxDepth, currentDepth + 1, targetHost);
      }
    }
  } catch (e) {
    console.warn(`Failed to scan ${normUrl}:`, e);
  }
}

// Pre-built line index for O(1) line lookups via binary search
function buildLineIndex(content) {
  const offsets = [0];
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '\n') {
      offsets.push(i + 1);
    }
  }
  return offsets;
}

function getLineFromIndex(lineIndex, charIndex) {
  let low = 0;
  let high = lineIndex.length - 1;
  while (low <= high) {
    const mid = (low + high) >>> 1;
    if (lineIndex[mid] <= charIndex) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return low; // 1-based line number
}

function extractEndpointsWithLines(content) {
  const lineIndex = buildLineIndex(content);
  const matches = [...content.matchAll(endpointRegex)];
  return matches.map(m => ({
    value: m[1],
    line: getLineFromIndex(lineIndex, m.index)
  })).filter(e => {
    // Filter out Webhooks from standard endpoints so they show as Secrets (Warning color)
    if (e.value.includes("hooks.slack.com") || e.value.includes("discord.com/api/webhooks")) return false;
    return filterUrl(e.value);
  });
}

function extractSecretsWithLines(content) {
  // Fast-Path: If nothing looks like a secret, skip 20+ regex scans
  if (!secretTrigger.test(content)) return [];

  const lineIndex = buildLineIndex(content);
  const found = [];
  for (const pattern of secretPatterns) {
    pattern.regex.lastIndex = 0;
    const matches = [...content.matchAll(pattern.regex)];
    matches.forEach(m => {
      // Prefer capture group if present (m[1]), otherwise use whole match (m[0])
      let val = (m[1] || m[0]).trim();

      // Anti-URL & False Positive Filter
      // Only filter actual file paths, not base64 keys containing slashes
      if (val.includes("/") && !val.includes("://") && (val.startsWith("/") || val.startsWith("./") || val.startsWith("../")) && val.split("/").length > 3) return;
      if (blockedSecretKeywords.some(bk => val.includes(bk))) return;
      if (val.length < 8 || val.length > 500) return;

      // Placeholder keyword filtering
      const matchStart = m.index || 0;
      const ctxStart = Math.max(0, matchStart - 50);
      const ctxEnd = Math.min(content.length, matchStart + m[0].length + 50);
      const surroundingContext = content.substring(ctxStart, ctxEnd);
      const lowerContext = surroundingContext.toLowerCase();
      const lowerVal = val.toLowerCase();

      if (placeholderValueKeywords.some(kw => lowerVal.includes(kw.toLowerCase()))) return;
      if (pattern.confidence !== 'high' && placeholderContextKeywords.some(kw => lowerContext.includes(kw.toLowerCase()))) return;

      // Run validate function if present
      if (pattern.validate && !pattern.validate(val, surroundingContext)) return;

      found.push({
        value: `${pattern.name}: ${val}`,
        line: getLineFromIndex(lineIndex, m.index),
        confidence: pattern.confidence
      });
    });
  }
  return found;
}

function extractFilesWithLines(content) {
  // Path-Fidelity File Detection - Updated to prioritize absolute URLs and avoid internal protocol truncation
  const fileRegex = /((?:https?:\/\/|(?<=["']))[^"'\s<>]*\.(?:json|xml|config|env|yaml|yml|sql|db|bak|zip|tar|gz|7z|pdf|doc|docx|js|html|php|asp|aspx|jsp|txt)(?:\?[^"'\s]*)?)(?:["'\s]|$)/gi;
  const lineIndex = buildLineIndex(content);
  const matches = [...content.matchAll(fileRegex)];

  return matches.map(m => ({
    value: m[1],
    line: getLineFromIndex(lineIndex, m.index)
  })).filter(f => {
    if (!f.value || f.value.startsWith(".")) return false;
    // Length check to avoid massive false positives
    if (f.value.length < 4 || f.value.length > 250) return false;
    return true;
  });
}

function extractInternalLinks(html, baseUrl) {
  const directoryBase = directoryfyUrl(baseUrl);
  const currentUrlObj = new URL(directoryBase);
  const targetHost = currentUrlObj.hostname.replace(/^www\./, ""); // Base domain comparison

  const re = /href=["']([^"']+)["']/gi;
  const links = [];
  let match;
  while ((match = re.exec(html)) !== null) {
    try {
      const url = new URL(match[1], directoryBase);
      const linkHost = url.hostname.replace(/^www\./, "");

      // Flexible Domain Matching (Allow subdomains and www)
      if ((linkHost === targetHost || url.hostname.endsWith("." + targetHost)) &&
        !url.pathname.endsWith(".js") && !url.pathname.endsWith(".css")) {
        links.push(normalizeUrl(url.href.split("#")[0]));
      }
    } catch (e) { console.warn('extractInternalLinks: invalid URL', match[1], e); }
  }
  return [...new Set(links)];
}

function extractScriptUrls(html, baseUrl) {
  const directoryBase = directoryfyUrl(baseUrl);
  const currentUrlObj = new URL(directoryBase);
  const targetHost = currentUrlObj.hostname.replace(/^www\./, "");

  const re = /<script[^>]+src=["']([^"']+)["']/gi;
  const scripts = [];
  let match;
  while ((match = re.exec(html)) !== null) {
    try {
      const url = new URL(match[1], directoryBase);
      const scriptHost = url.hostname.replace(/^www\./, "");

      // Flexible Domain Matching for Scripts
      if (scriptHost === targetHost || url.hostname.endsWith("." + targetHost) || !url.hostname) {
        scripts.push(normalizeUrl(url.href));
      }
    } catch (e) { console.warn('extractScriptUrls: invalid URL', match[1], e); }
  }
  return [...new Set(scripts)];
}

// Navigation & Tool Switching
const navCrawler = document.getElementById("navCrawler");
const navProber = document.getElementById("navProber");
const crawlerSection = document.getElementById("crawler-section");
const proberSection = document.getElementById("prober-section");

navCrawler.onclick = () => {
  navCrawler.classList.add("active");
  navProber.classList.remove("active");
  crawlerSection.style.display = "block";
  proberSection.style.display = "none";
};

navProber.onclick = () => {
  navProber.classList.add("active");
  navCrawler.classList.remove("active");
  proberSection.style.display = "block";
  crawlerSection.style.display = "none";
};

// v2.0: Probing & Parameter Discovery Logic
const probeBtn = document.getElementById("probeBtn");
const stopProbeBtn = document.getElementById("stopProbeBtn");
const proberResults = document.getElementById("prober-results");
const proberUrlInput = document.getElementById("proberUrlInput");
const proberProgressBar = document.getElementById("prober-progress-bar");
const proberProgressContainer = document.getElementById("prober-progress-container");
const proberStatus = document.getElementById("prober-status");

// Prober Stats Elements
const proberStat200 = document.getElementById("prober-stat-200");
const proberStat403 = document.getElementById("prober-stat-403");
const proberStat404 = document.getElementById("prober-stat-404");
const proberFilterSection = document.getElementById("prober-filter-section");

// v2.0 Length Filters
const proberLengthFilters = document.getElementById("prober-length-filters");
const proberIncludeLength = document.getElementById("proberIncludeLength");
const proberExcludeLength = document.getElementById("proberExcludeLength");

let proberData = []; // v2.0: Store results for filtering
let activeProberFilter = "all";
let isProberStopped = false;
let proberAbortController = null;

probeBtn.onclick = async () => {
  let url = proberUrlInput.value.trim();
  if (!url) return alert("Enter a URL to probe");
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;

  try {
    // v2.0 Fix: Strip trailing slash from origin to prevent // in paths
    const origin = new URL(url).origin.replace(/\/+$/, "");
    proberResults.innerHTML = "";
    proberResults.style.display = "block";
    proberProgressContainer.style.display = "block";
    proberFilterSection.style.display = "flex"; // v2.0: Enable live filtering during scan
    proberLengthFilters.style.display = "flex"; // Show length filters
    proberProgressBar.style.width = "0%";
    const probPercentEl = document.getElementById("prober-progress-percent");
    if (probPercentEl) probPercentEl.innerText = "0%";

    // Reset Stats & Data
    proberData = [];
    let stats = { 200: 0, 403: 0, 404: 0 };
    proberStat200.innerText = "0";
    proberStat403.innerText = "0";
    proberStat404.innerText = "0";

    probeBtn.style.display = "none";
    stopProbeBtn.style.display = "inline-block";
    stopProbeBtn.disabled = false;
    isProberStopped = false;
    proberAbortController = new AbortController();

    let completed = 0;
    const total = sensitivePaths.length;
    const delay = getRequestDelay();
    const concurrency = 5;

    await asyncPool(concurrency, sensitivePaths, async (path) => {
      if (isProberStopped) return;

      await new Promise(r => setTimeout(r, delay));

      if (isProberStopped) {
        proberStatus.innerText = `Probing stopped manually.`;
        return;
      }

      completed++;
      const percent = Math.round((completed / total) * 100);
      proberProgressBar.style.width = percent + "%";
      const probPercentEl = document.getElementById("prober-progress-percent");
      if (probPercentEl) probPercentEl.innerText = percent + "%";
      proberStatus.innerText = `Probing: ${path} (${completed}/${total})`;

      // Ensure path starts with / but origin doesn't end with it
      const cleanPath = path.startsWith("/") ? path : "/" + path;
      const fullUrl = origin + cleanPath;
      const proxyUrlWithTarget = proxyUrl(fullUrl);

      try {
        const res = await fetchWithTimeout(proxyUrlWithTarget, { method: 'GET' }, 10000, proberAbortController.signal);
        const status = res.status;
        const text = await res.text();
        const length = text.length;

        // Update stats
        if (status === 200) stats[200]++;
        else if (status === 403 || status === 401) stats[403]++;
        else stats[404]++; // 404 and others

        proberStat200.innerText = stats[200];
        proberStat403.innerText = stats[403];
        proberStat404.innerText = stats[404];
        updateProberTabBadges();

        const resultItem = { path, status, fullUrl, length };
        proberData.push(resultItem);

        // Live update UI if it matches current filter
        if (doesItemMatchFilters(resultItem)) {
          renderProberLine(path, status, fullUrl, length);
        }
      } catch (e) {
        console.warn('Prober fetch failed:', path, e);
        stats[404]++;
        proberStat404.innerText = stats[404];
        updateProberTabBadges();
        const resultItem = { path, status: "ERROR", fullUrl, length: 0 };
        proberData.push(resultItem);

        if (doesItemMatchFilters(resultItem)) {
          renderProberLine(path, "ERROR", fullUrl, 0);
        }
      }
    });
    if (!isProberStopped) {
      proberStatus.innerText = `Probing complete! ${total} paths checked.`;
    }
    proberFilterSection.style.display = "flex";
    const proberExportSection = document.getElementById("proberExportSection");
    if (proberExportSection) proberExportSection.style.display = "flex";
    updateProberTabBadges();
  } catch (e) {
    alert("Invalid URL");
  } finally {
    probeBtn.style.display = "inline-block";
    stopProbeBtn.style.display = "none";
  }
};

stopProbeBtn.onclick = () => {
  isProberStopped = true;
  stopProbeBtn.disabled = true;
  if (proberAbortController) proberAbortController.abort();
  proberStatus.innerText = "Stopping prober... Finishing current request.";
};

const filterProberResults = (filter) => {
  if (filter) activeProberFilter = filter;
  proberResults.innerHTML = "";

  const fragment = document.createDocumentFragment();

  proberData.forEach(item => {
    if (doesItemMatchFilters(item)) {
      const line = buildProberLineElement(item.path, item.status, item.fullUrl, item.length);
      fragment.appendChild(line);
    }
  });

  proberResults.appendChild(fragment);

  // Update button active state
  document.querySelectorAll("[data-prober-filter]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-prober-filter") === activeProberFilter);
  });
};

function doesItemMatchFilters(item) {
  // 1. Check Status Filter
  const statusNum = parseInt(item.status);
  let statusMatch = false;

  if (activeProberFilter === "all") statusMatch = true;
  else if (activeProberFilter === "200" && statusNum === 200) statusMatch = true;
  else if (activeProberFilter === "403" && (statusNum === 403 || statusNum === 401)) statusMatch = true;
  else if (activeProberFilter === "404" && (statusNum === 404 || item.status === "ERROR")) statusMatch = true;

  if (!statusMatch) return false;

  // 2. Check Length Filters (Include / Exclude)
  const incStrings = proberIncludeLength.value.split(',').map(s => s.trim()).filter(s => s !== "");
  const excStrings = proberExcludeLength.value.split(',').map(s => s.trim()).filter(s => s !== "");

  const itemLenStr = String(item.length);

  // If include list has items, item.length MUST be in the list
  if (incStrings.length > 0 && !incStrings.includes(itemLenStr)) {
    return false;
  }

  // If exclude list has items, item.length MUST NOT be in the list
  if (excStrings.length > 0 && excStrings.includes(itemLenStr)) {
    return false;
  }

  return true;
}

// Bind live length filtering
proberIncludeLength.addEventListener('input', () => filterProberResults());
proberExcludeLength.addEventListener('input', () => filterProberResults());

// Prober Filter Click Event
document.querySelectorAll("#prober-filter-section .tab-btn").forEach(btn => {
  btn.onclick = () => filterProberResults(btn.getAttribute("data-prober-filter"));
});

function buildProberLineElement(path, status, fullUrl, length) {
  const line = document.createElement("div");
  line.className = "prober-line";

  let statusClass = "status-error"; // Default Red
  if (status === 200) statusClass = "status-200"; // Green
  else if (status === 403) statusClass = "status-403"; // Orange
  else if (status === 401) statusClass = "status-401"; // Dark Orange
  else if (status === 404) statusClass = "status-404"; // Red (Specified)

  // Path span
  const pathSpan = document.createElement("span");
  pathSpan.className = "prober-path";
  pathSpan.style.cssText = "flex: 1; word-break: break-all; padding-right: 15px;";
  pathSpan.textContent = path;

  // Right container
  const rightDiv = document.createElement("div");
  rightDiv.style.cssText = "display: flex; align-items: center; justify-content: flex-end; flex-shrink: 0;";

  // Status span
  const statusSpan = document.createElement("span");
  statusSpan.className = `prober-status ${statusClass}`;
  statusSpan.style.cssText = "width: 50px; text-align: center;";
  statusSpan.textContent = status;

  // Open button container
  const openDiv = document.createElement("div");
  openDiv.style.cssText = "width: 75px; text-align: center; margin-left: 5px;";

  if (status === 200) {
    const openLink = document.createElement("a");
    openLink.href = fullUrl;
    openLink.target = "_blank";
    openLink.className = "prober-open-btn-200";
    openLink.style.marginLeft = "0";
    openLink.textContent = "OPEN\u{1F517}";
    openDiv.appendChild(openLink);
  } else if (status === 403 || status === 401) {
    const openLink = document.createElement("a");
    openLink.href = fullUrl;
    openLink.target = "_blank";
    openLink.className = "prober-open-btn-403";
    openLink.style.marginLeft = "0";
    openLink.textContent = "OPEN\u{1F517}";
    openDiv.appendChild(openLink);
  }

  // Length display container
  const lengthDiv = document.createElement("div");
  lengthDiv.style.cssText = "width: 75px; text-align: right; margin-left: 5px;";

  if (length !== undefined) {
    const lengthSpan = document.createElement("span");
    lengthSpan.className = "prober-length";
    lengthSpan.style.cssText = "color:var(--text-dim); font-size:0.85em; font-family: monospace;";
    lengthSpan.textContent = `[${length}]`;
    lengthDiv.appendChild(lengthSpan);
  }

  rightDiv.appendChild(statusSpan);
  rightDiv.appendChild(openDiv);
  rightDiv.appendChild(lengthDiv);

  line.appendChild(pathSpan);
  line.appendChild(rightDiv);

  return line;
}

function renderProberLine(path, status, fullUrl, length) {
  const line = buildProberLineElement(path, status, fullUrl, length);

  // Remove loading text if first result
  if (proberResults.querySelector(".status")) proberResults.innerHTML = "";
  proberResults.appendChild(line);
}

// Comprehensive helper to identify files (aligned with regex)
function isInterestingFile(url) {
  if (!url) return false;
  const cleaned = url.split("?")[0].toLowerCase();
  const interestingExtensions = [
    ".json", ".xml", ".config", ".env", ".yaml", ".yml", ".sql", ".db", ".bak",
    ".zip", ".tar", ".gz", ".7z", ".pdf", ".doc", ".docx", ".js", ".html",
    ".php", ".asp", ".aspx", ".jsp", ".txt"
  ];
  return interestingExtensions.some(ext => cleaned.endsWith(ext));
}

function filterUrl(url) {
  const lowered = (url || "").toLowerCase();
  return (
    lowered &&
    !excludedExtensions.some(ext => lowered.endsWith(ext)) &&
    !externalDomainsToIgnore.some(domain => lowered.includes(domain)) &&
    !disallowedPrefixes.some(prefix => lowered.startsWith(prefix)) &&
    !lowered.includes("base64") &&
    lowered.length < 300
  );
}

function renderResults(filter = "", category = "all") {
  results.innerHTML = "";
  const grouped = {};

  state.allData.forEach(item => {
    if (category !== "all" && item.type !== category.slice(0, -1)) return;
    if (filter && !item.value.toLowerCase().includes(filter.toLowerCase())) return;

    if (!grouped[item.source]) grouped[item.source] = [];
    grouped[item.source].push(item);
  });

  const sourceEntries = Object.entries(grouped);
  if (sourceEntries.length === 0) {
    const noResultsDiv = document.createElement("div");
    noResultsDiv.className = "status";
    noResultsDiv.textContent = "No results found matching your criteria.";
    results.appendChild(noResultsDiv);
    return;
  }

  const fragment = document.createDocumentFragment();

  for (const [source, items] of sourceEntries) {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h3");
    title.innerText = source;
    card.appendChild(title);

    const list = document.createElement("ol");
    items.forEach(item => {
      const li = document.createElement("li");

      const lineSpan = document.createElement("span");
      lineSpan.className = "line-number";
      lineSpan.innerText = `[L${item.line}]`;

      const span = document.createElement("span");
      span.className = `endpoint-text ${item.type === 'secret' ? 'secret-item' : ''}`;
      span.innerText = item.value;

      const copyBtn = document.createElement("button");
      copyBtn.className = "copy-btn";
      copyBtn.innerHTML = "📋";
      copyBtn.onclick = () => copyToClipboard(item.value, copyBtn);

      li.appendChild(lineSpan);
      li.appendChild(span);

      if (item.type === 'secret' && item.confidence) {
        const badge = document.createElement("span");
        const level = item.confidence;
        badge.className = `confidence-badge confidence-${level}`;
        badge.innerText = level === 'high' ? 'HIGH' : level === 'medium' ? 'MED' : 'LOW';
        li.appendChild(badge);
      }

      li.appendChild(copyBtn);
      list.appendChild(li);
    });
    card.appendChild(list);
    fragment.appendChild(card);
  }

  results.appendChild(fragment);
}

async function copyToClipboard(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    btn.classList.add("copied");
    btn.innerText = "✅";
    setTimeout(() => {
      btn.classList.remove("copied");
      btn.innerText = "📋";
    }, 2000);
  } catch (e) { console.warn('Clipboard write failed:', e); }
}

// Tabs & Filter Logic (Crawler Section)
document.querySelectorAll("#crawler-section .tab-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelector("#crawler-section .tab-btn.active").classList.remove("active");
    btn.classList.add("active");
    renderResults(document.getElementById("filterInput").value, btn.dataset.tab);
  };
});

document.getElementById("filterInput").oninput = (e) => {
  const activeTab = document.querySelector(".tab-btn.active").dataset.tab;
  renderResults(e.target.value, activeTab);
};

// Advanced Exports
const exportCsv = document.getElementById("exportCsv");
const exportMd = document.getElementById("exportMd");

exportCsv.onclick = () => {
  const csv = "Source,Line,Type,Value,Confidence\n" + state.allData.map(d => `"${d.source}",${d.line},"${d.type}","${d.value.replace(/"/g, '""')}","${d.confidence || ''}"`).join("\n");
  downloadFile("jjs-results.csv", csv, "text/csv");
};

exportMd.onclick = () => {
  let md = "# JSpider Scan Results\n\n";
  md += `**Total Endpoints:** ${state.endpoints.size}\n`;
  md += `**Total Secrets:** ${state.secrets.size}\n\n`;

  const grouped = {};
  state.allData.forEach(d => {
    if (!grouped[d.source]) grouped[d.source] = [];
    grouped[d.source].push(d);
  });

  for (const [src, items] of Object.entries(grouped)) {
    md += `### ${src}\n`;
    items.forEach(it => md += `- [L${it.line}] [${it.type}]${it.confidence ? ' [' + it.confidence + ']' : ''} ${it.value}\n`);
    md += "\n";
  }
  downloadFile("jjs-report.md", md, "text/markdown");
};

exportTxt.onclick = () => {
  const content = state.allData.map(d => `[L${d.line}] [${d.type}]${d.confidence ? ' [' + d.confidence + ']' : ''} ${d.value} (Source: ${d.source})`).join("\n");
  downloadFile("jjs-endpoints.txt", content, "text/plain");
};

exportJson.onclick = () => {
  const json = JSON.stringify(state.allData, null, 2);
  downloadFile("jjs-results.json", json, "application/json");
};

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    document.body.removeChild(link);
  }, 0);
}

// Settings Panel
(function initSettings() {
  const settingsToggle = document.getElementById("settingsToggle");
  const settingsContent = document.getElementById("settingsContent");
  const settingsProxyUrl = document.getElementById("settingsProxyUrl");
  const requestDelayInput = document.getElementById("requestDelayInput");
  const saveSettingsBtn = document.getElementById("saveSettingsBtn");

  if (settingsToggle && settingsContent) {
    settingsToggle.addEventListener("click", () => {
      const isOpen = settingsContent.style.display !== "none";
      settingsContent.style.display = isOpen ? "none" : "block";
      settingsToggle.querySelector(".settings-arrow").textContent = isOpen ? "\u25B6" : "\u25BC";
    });
  }

  if (settingsProxyUrl) {
    settingsProxyUrl.value = localStorage.getItem('jspider_proxy_url') || 'https://aged-unit-e2e8.iamshafayat.workers.dev/?url=';
  }
  if (requestDelayInput) {
    requestDelayInput.value = localStorage.getItem('jspider_request_delay') || '50';
  }

  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", () => {
      const proxyVal = settingsProxyUrl ? settingsProxyUrl.value.trim() : '';
      const delayVal = requestDelayInput ? requestDelayInput.value.trim() : '50';

      if (proxyVal) {
        try {
          const parsed = new URL(proxyVal);
          if (parsed.protocol !== 'https:') {
            alert('Proxy URL must use https:// scheme.');
            return;
          }
          localStorage.setItem('jspider_proxy_url', proxyVal);
        } catch (e) {
          alert('Invalid Proxy URL. Please enter a valid https:// URL.');
          return;
        }
      }
      localStorage.setItem('jspider_request_delay', delayVal);

      saveSettingsBtn.textContent = "Saved!";
      setTimeout(() => { saveSettingsBtn.textContent = "Save Settings"; }, 2000);
    });
  }
})();

// ==================== TAB BADGES ====================
function updateTabBadges() {
  const tabs = document.querySelectorAll("#filter-section .tab-btn");
  tabs.forEach(btn => {
    const tab = btn.dataset.tab;
    const badge = btn.querySelector(".tab-badge");
    if (!badge) return;
    let count = 0;
    if (tab === "all") count = state.allData.length;
    else if (tab === "endpoints") count = state.endpoints.size;
    else if (tab === "parameters") count = state.parameters.size;
    else if (tab === "secrets") count = state.secrets.size;
    else if (tab === "files") count = state.files.size;
    badge.textContent = count > 0 ? count : "";
  });
}

function updateProberTabBadges() {
  const stats = { all: 0, 200: 0, 403: 0, 404: 0 };
  proberData.forEach(item => {
    stats.all++;
    const s = parseInt(item.status);
    if (s === 200) stats[200]++;
    else if (s === 403 || s === 401) stats[403]++;
    else stats[404]++;
  });
  const tabs = document.querySelectorAll("#prober-filter-section .tab-btn");
  tabs.forEach(btn => {
    const filter = btn.getAttribute("data-prober-filter");
    const badge = btn.querySelector(".tab-badge");
    if (!badge) return;
    let count = 0;
    if (filter === "all") count = stats.all;
    else if (filter === "200") count = stats[200];
    else if (filter === "403") count = stats[403];
    else if (filter === "404") count = stats[404];
    badge.textContent = count > 0 ? count : "";
  });
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && document.activeElement === urlInput) {
    e.preventDefault();
    scanBtn.click();
  } else if (e.key === "Enter" && document.activeElement === proberUrlInput) {
    e.preventDefault();
    probeBtn.click();
  } else if (e.key === "Escape") {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (state.isScanning && !state.isCrawlerStopped) {
      stopScanBtn.click();
    } else if (!isProberStopped && proberProgressContainer.style.display !== "none") {
      stopProbeBtn.click();
    }
  }
});

// ==================== PROBER EXPORT ====================
(function initProberExport() {
  const proberExportTxt = document.getElementById("proberExportTxt");
  const proberExportJson = document.getElementById("proberExportJson");
  const proberExportCsv = document.getElementById("proberExportCsv");

  if (proberExportTxt) {
    proberExportTxt.addEventListener("click", () => {
      const content = proberData.map(d =>
        `[${d.status}] ${d.path} (${d.length} bytes) - ${d.fullUrl}`
      ).join("\n");
      downloadFile("jspider-prober-results.txt", content, "text/plain");
    });
  }

  if (proberExportJson) {
    proberExportJson.addEventListener("click", () => {
      const json = JSON.stringify(proberData, null, 2);
      downloadFile("jspider-prober-results.json", json, "application/json");
    });
  }

  if (proberExportCsv) {
    proberExportCsv.addEventListener("click", () => {
      const escapeCsvCell = (val) => {
        let str = String(val);
        str = str.replace(/"/g, '""');
        if (/^[=+\-@]/.test(str)) str = "'" + str;
        return '"' + str + '"';
      };
      const csv = "Path,Status,Length,URL\n" + proberData.map(d =>
        `${escapeCsvCell(d.path)},${escapeCsvCell(d.status)},${escapeCsvCell(d.length)},${escapeCsvCell(d.fullUrl)}`
      ).join("\n");
      downloadFile("jspider-prober-results.csv", csv, "text/csv");
    });
  }
})();

// ==================== SCAN HISTORY ====================
function saveScanHistory(url) {
  try {
    let history = JSON.parse(localStorage.getItem('jspider_scan_history') || '[]');
    const entry = {
      url: url,
      date: new Date().toISOString(),
      endpoints: state.endpoints.size,
      secrets: state.secrets.size,
      files: state.files.size
    };
    history.unshift(entry);
    if (history.length > 10) history = history.slice(0, 10);
    localStorage.setItem('jspider_scan_history', JSON.stringify(history));
    renderScanHistory();
  } catch (e) { console.warn('saveScanHistory failed:', e); }
}

function renderScanHistory() {
  const section = document.getElementById("scanHistorySection");
  const list = document.getElementById("scanHistoryList");
  if (!section || !list) return;

  try {
    const history = JSON.parse(localStorage.getItem('jspider_scan_history') || '[]');
    if (history.length === 0) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";
    list.innerHTML = "";

    history.forEach(item => {
      const row = document.createElement("div");
      row.className = "scan-history-item";
      row.addEventListener("click", () => {
        urlInput.value = item.url;
      });

      const urlSpan = document.createElement("span");
      urlSpan.className = "scan-history-url";
      urlSpan.textContent = item.url.length > 40 ? item.url.substring(0, 40) + "..." : item.url;
      urlSpan.title = item.url;

      const metaDiv = document.createElement("div");
      metaDiv.className = "scan-history-meta";

      const dateSpan = document.createElement("span");
      const d = new Date(item.date);
      dateSpan.textContent = d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const countsDiv = document.createElement("div");
      countsDiv.className = "scan-history-counts";
      countsDiv.innerHTML = "";

      const epSpan = document.createElement("span");
      epSpan.textContent = item.endpoints + " ep";
      countsDiv.appendChild(epSpan);

      const secSpan = document.createElement("span");
      secSpan.textContent = item.secrets + " sec";
      countsDiv.appendChild(secSpan);

      const fileSpan = document.createElement("span");
      fileSpan.textContent = item.files + " files";
      countsDiv.appendChild(fileSpan);

      metaDiv.appendChild(countsDiv);
      metaDiv.appendChild(dateSpan);

      row.appendChild(urlSpan);
      row.appendChild(metaDiv);
      list.appendChild(row);
    });
  } catch (e) { console.warn('renderScanHistory failed:', e); }
}

// Render scan history on page load
renderScanHistory();
