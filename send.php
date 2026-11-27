<?php
/**
 * Vellaro Interiors quote form handler (Hostinger).
 * Recommended: configure SMTP in hPanel or swap mail() for PHPMailer with the business SMTP account
 * so messages do not land in spam.
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const TO_EMAIL   = 'vellaro.interiors.llc@gmail.com';
const FROM_EMAIL = 'no-reply@vellaro.escolats.com.br'; // TODO: use a mailbox on the final domain

function respond(bool $ok, string $message, int $code = 200): void {
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Method not allowed.', 405);
}

// Honeypot: bots fill hidden fields. Pretend success.
if (!empty($_POST['company'])) {
    respond(true, 'Thank you.');
}

require __DIR__ . '/antispam.php';

// Basic rate limit: one submission per 30 seconds per session.
session_start();
if (isset($_SESSION['last_submit']) && time() - (int)$_SESSION['last_submit'] < 30) {
    respond(false, 'Please wait a moment before sending again.', 429);
}

function clean(string $key, int $max = 200): string {
    $v = isset($_POST[$key]) ? (string)$_POST[$key] : '';
    $v = trim(strip_tags($v));
    $v = preg_replace('/[\r\n]+/', ' ', $v) ?? '';
    return mb_substr($v, 0, $max);
}

$name    = clean('name', 120);
$phone   = clean('phone', 40);
$email   = clean('email', 160);
$town    = clean('town', 80);
$service = clean('service', 80);
$pref    = clean('contact_pref', 10);
$details = isset($_POST['details']) ? mb_substr(trim(strip_tags((string)$_POST['details'])), 0, 2000) : '';
$timeline = clean('timeline', 40);
$consent  = clean('consent', 5) === 'yes' ? 'Yes (call/text consent shown on form)' : 'Not recorded';
$source   = clean('source_page', 20) ?: 'website';
$tracking = [];
foreach (['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as $k) {
    $v = clean($k, 200);
    if ($v !== '') { $tracking[] = "{$k}: {$v}"; }
}

$errors = [];
if (mb_strlen($name) < 2) { $errors[] = 'name'; }
if (strlen(preg_replace('/\D/', '', $phone) ?? '') < 10) { $errors[] = 'phone'; }
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) { $errors[] = 'email'; }
if (mb_strlen($town) < 2) { $errors[] = 'town'; }
if ($service === '') { $errors[] = 'service'; }
if (!in_array($pref, ['Text', 'Call', 'Email'], true)) { $pref = 'Text'; }

if ($errors) {
    respond(false, 'Please check: ' . implode(', ', $errors) . '.', 422);
}

$subject = ($source === 'lp' ? '[LP] ' : '') . "New estimate request: {$service} ({$town})";
$body  = "New estimate request from the website\n\n";
$body .= "Name: {$name}\n";
$body .= "Phone: {$phone}\n";
$body .= "Email: " . ($email ?: 'not provided') . "\n";
$body .= "Town or ZIP: {$town}\n";
$body .= "Service: {$service}\n";
$body .= "Preferred contact: {$pref}\n";
if ($timeline !== '') { $body .= "Timeline: {$timeline}\n"; }
$body .= "Source: " . ($source === 'lp' ? 'Paid-traffic landing page' : 'Website') . "\n";
$body .= "Call/text consent: {$consent}\n";
if ($tracking) { $body .= "Tracking: " . implode(' | ', $tracking) . "\n"; }
$body .= "\n";
$body .= "Project details:\n" . ($details ?: 'none') . "\n\n";
$body .= "Sent " . date('Y-m-d H:i') . " from vellaro.escolats.com.br\n";

$headers   = [];
$headers[] = 'From: Vellaro Website <' . FROM_EMAIL . '>';
if ($email !== '') { $headers[] = 'Reply-To: ' . $name . ' <' . $email . '>'; }
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail(TO_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$sent) {
    respond(false, 'Mail server error.', 500);
}

$_SESSION['last_submit'] = time();
respond(true, 'Thank you. Your request is in.');
