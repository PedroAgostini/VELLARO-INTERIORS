<?php
/**
 * Vellaro Interiors antispam layer. Included by send.php before any mail is sent.
 * Layers: allowed origin, minimum fill time, per-IP rate limit, link and gibberish filters.
 * A request flagged as a bot gets a fake success so it does not retry.
 */
declare(strict_types=1);

const ALLOWED_HOSTS     = ['vellaro.escolats.com.br', 'www.vellaro.escolats.com.br', 'localhost', '127.0.0.1'];
const MIN_FILL_SECONDS  = 3;
const MAX_PER_HOUR      = 5;

function antispam_fake_ok(): void {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Thank you.']);
    exit;
}

function antispam_block(string $message, int $code = 400): void {
    http_response_code($code);
    echo json_encode(['ok' => false, 'message' => $message]);
    exit;
}

// 1. Origin: when the browser sends Origin or Referer it must be our own host
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '') {
    $host = strtolower((string)parse_url($origin, PHP_URL_HOST));
    if ($host !== '' && !in_array($host, ALLOWED_HOSTS, true)) {
        antispam_block('Request not allowed.', 403);
    }
}

// 2. Fill time: the page stamps the form when it loads, bots post instantly or without it
$ts = isset($_POST['ts']) ? (int)$_POST['ts'] : 0;
if ($ts <= 0) {
    antispam_fake_ok();
}
$elapsed = (int)floor(microtime(true)) - (int)floor($ts / 1000);
if ($elapsed < MIN_FILL_SECONDS || $elapsed > 86400) {
    antispam_fake_ok();
}

// 3. Rate limit per IP (file based, works on shared hosting)
$ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = rtrim(sys_get_temp_dir(), '/' . DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'vellaro_rl_' . md5($ip) . '.json';
$now  = time();
$hits = [];
if (is_file($file)) {
    $hits = json_decode((string)@file_get_contents($file), true) ?: [];
    $hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - 3600));
}
if (count($hits) >= MAX_PER_HOUR) {
    antispam_block('Too many requests. Please call or text (978) 417-8542.', 429);
}
$hits[] = $now;
@file_put_contents($file, json_encode($hits), LOCK_EX);

// 4. Content filters: no links in short fields, few links in details
$linkPattern = '~(https?://|www\.|\.ru\b|\.xyz\b|\[url|<a\s)~i';
foreach (['name', 'town', 'phone'] as $field) {
    if (isset($_POST[$field]) && preg_match($linkPattern, (string)$_POST[$field])) {
        antispam_fake_ok();
    }
}
if (isset($_POST['details']) && preg_match_all('~https?://~i', (string)$_POST['details']) > 1) {
    antispam_fake_ok();
}
// Names made of one long run of consonants are almost always bots
if (isset($_POST['name']) && preg_match('~[bcdfghjklmnpqrstvwxz]{7,}~i', (string)$_POST['name'])) {
    antispam_fake_ok();
}
