<?php
declare(strict_types=1);

/*
 * Contact form endpoint for Hostinger.
 * - Server-side validation that mirrors the form
 * - Honeypot field ("website")
 * - Per-IP rate limit, stored as hashed IPs outside public_html
 * - Mail settings read from ../../irifly-config/mail.php (outside public_html)
 * Responds with JSON: {ok:true} | {ok:false, errors:{field:message}} (422) | {ok:false} (4xx/5xx)
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false]);
}

$configDir = dirname(__DIR__, 2) . '/irifly-config';
$configFile = $configDir . '/mail.php';
if (!is_file($configFile)) {
    error_log('irifly contact: missing config at ' . $configFile);
    respond(500, ['ok' => false]);
}
$config = require $configFile;

// Same-origin check (browsers always send Origin on a fetch POST).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = $config['allowed_origins'] ?? [];
if ($origin !== '' && $allowed && !in_array($origin, $allowed, true)) {
    respond(403, ['ok' => false]);
}

// Honeypot: pretend success so bots learn nothing.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

// ---------- Validation ----------
$services = [
    'Web development', 'Custom software', 'Mobile apps', 'UI and UX design', 'E-commerce',
    'Digital transformation', 'APIs and integration', 'IT consulting and support', 'Irifly CRM', 'Not sure yet',
];
$budgetsInr = ['Under ₹5 lakh', '₹5–15 lakh', '₹15–50 lakh', 'Above ₹50 lakh', 'Outside India'];
$budgetsUsd = ['Under $10,000', '$10,000–30,000', '$30,000–100,000', 'Above $100,000'];

$in = static fn(string $k): string => trim((string)($_POST[$k] ?? ''));
$oneLine = static fn(string $s): string => preg_replace('/[\r\n\t]+/', ' ', $s) ?? '';

$name = $oneLine($in('name'));
$email = $oneLine($in('email'));
$phone = $oneLine($in('phone'));
$company = $oneLine($in('company'));
$service = $in('service');
$budget = $in('budget');
$budgetUsd = $in('budgetUsd');
$message = $in('message');

$errors = [];
if ($name === '') $errors['name'] = 'Enter your name.';
elseif (mb_strlen($name) > 100) $errors['name'] = 'Keep your name under 100 characters.';
if ($email === '') $errors['email'] = 'Enter your work email.';
elseif (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 200) $errors['email'] = 'Enter an email address like name@company.com.';
if ($phone !== '' && !preg_match('/^[+()\d\s-]{7,20}$/', $phone)) $errors['phone'] = 'Enter a phone number with digits only, or leave it empty.';
if ($company === '') $errors['company'] = "Enter your company name, or your own name if it's just you.";
elseif (mb_strlen($company) > 150) $errors['company'] = 'Keep the company name under 150 characters.';
if (!in_array($service, $services, true)) $errors['service'] = 'Choose what you need. Pick “Not sure yet” if you\'re still deciding.';
if ($budget !== '' && !in_array($budget, $budgetsInr, true)) $errors['budget'] = 'Choose a budget from the list, or leave it empty.';
if ($budgetUsd !== '' && !in_array($budgetUsd, $budgetsUsd, true)) $errors['budgetUsd'] = 'Choose a budget from the list, or leave it empty.';
if (mb_strlen($message) < 10) $errors['message'] = 'Tell us a little about the project, at least a sentence.';
elseif (mb_strlen($message) > 5000) $errors['message'] = 'Keep the message under 5,000 characters.';

if ($errors) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}

// ---------- Rate limit (after validation, so typos don't use up attempts) ----------
$limit = (int)($config['rate_limit'] ?? 5);
$window = (int)($config['rate_window'] ?? 3600);
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$store = $configDir . '/ratelimit';
if (!is_dir($store)) @mkdir($store, 0700, true);
// Remove records older than the window so nothing about a visitor is kept longer than needed.
foreach (glob($store . '/*.json') ?: [] as $old) {
    if (@filemtime($old) < time() - $window) @unlink($old);
}
$file = $store . '/' . hash('sha256', $ip . '|' . $configFile) . '.json';
$now = time();
$fh = @fopen($file, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
    $hits = json_decode(stream_get_contents($fh) ?: '[]', true) ?: [];
    $hits = array_values(array_filter($hits, static fn($t) => is_int($t) && $t > $now - $window));
    if (count($hits) >= $limit) {
        flock($fh, LOCK_UN);
        fclose($fh);
        header('Retry-After: ' . $window);
        respond(429, ['ok' => false]);
    }
    $hits[] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($hits));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
}

// ---------- Compose ----------
$to = (string)($config['to'] ?? '');
$from = (string)($config['from'] ?? '');
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || !filter_var($from, FILTER_VALIDATE_EMAIL)) {
    error_log('irifly contact: to/from not set in config');
    respond(500, ['ok' => false]);
}
$fromName = (string)($config['from_name'] ?? 'Irifly website');

$budgetLine = $budget === 'Outside India' ? 'Outside India' . ($budgetUsd ? " ($budgetUsd)" : '') : ($budget ?: 'Not given');
$subject = 'Website enquiry: ' . $service . ' from ' . $company;
$body = implode("\n", [
    "Name:     $name",
    "Email:    $email",
    'Phone:    ' . ($phone ?: 'Not given'),
    "Company:  $company",
    "Needs:    $service",
    "Budget:   $budgetLine",
    '',
    $message,
    '',
    '--',
    'Sent from the contact form on irifly.com at ' . gmdate('Y-m-d H:i') . ' UTC',
]);

$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encFromName = '=?UTF-8?B?' . base64_encode($fromName) . '?=';
$headers = [
    'Date: ' . date('r'),
    "From: $encFromName <$from>",
    "To: <$to>",
    "Reply-To: <$email>",
    "Subject: $encSubject",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($from, '@'), 1) . '>',
];
$encodedBody = chunk_split(base64_encode($body), 76, "\n");

$sent = !empty($config['smtp_host'])
    ? smtp_send($config, $from, $to, $headers, $encodedBody)
    : mail($to, $encSubject, $encodedBody, implode("\r\n", array_filter($headers, static fn($h) => !str_starts_with($h, 'To:') && !str_starts_with($h, 'Subject:'))), '-f' . $from);

respond($sent ? 200 : 502, ['ok' => $sent]);

// ---------- Minimal SMTP client (AUTH LOGIN over SSL or STARTTLS) ----------
function smtp_send(array $c, string $from, string $to, array $headers, string $body): bool
{
    $secure = $c['smtp_secure'] ?? 'ssl';
    $host = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $c['smtp_host'] . ':' . (int)$c['smtp_port'];
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client($host, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) {
        error_log("irifly contact: SMTP connect failed: $errstr");
        return false;
    }
    stream_set_timeout($s, 15);
    $read = static function () use ($s): string {
        $data = '';
        while (($line = fgets($s, 515)) !== false) {
            $data .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $data;
    };
    $cmd = static function (string $line, array $ok) use ($s, $read): bool {
        if ($line !== '') fwrite($s, $line . "\r\n");
        $resp = $read();
        if (!in_array((int)substr($resp, 0, 3), $ok, true)) {
            error_log('irifly contact: SMTP unexpected reply: ' . trim($resp));
            return false;
        }
        return true;
    };
    $ehlo = 'EHLO ' . (gethostname() ?: 'localhost');
    $ok = $cmd('', [220]) && $cmd($ehlo, [250]);
    if ($ok && $secure === 'tls') {
        $ok = $cmd('STARTTLS', [220])
            && stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)
            && $cmd($ehlo, [250]);
    }
    $ok = $ok
        && $cmd('AUTH LOGIN', [334])
        && $cmd(base64_encode((string)$c['smtp_user']), [334])
        && $cmd(base64_encode((string)$c['smtp_pass']), [235])
        && $cmd("MAIL FROM:<$from>", [250])
        && $cmd("RCPT TO:<$to>", [250, 251])
        && $cmd('DATA', [354]);
    if ($ok) {
        $data = implode("\r\n", $headers) . "\r\n\r\n" . str_replace("\n", "\r\n", rtrim($body)) . "\r\n.";
        $ok = $cmd($data, [250]);
    }
    @fwrite($s, "QUIT\r\n");
    fclose($s);
    return $ok;
}
