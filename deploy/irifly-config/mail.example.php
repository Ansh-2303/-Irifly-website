<?php
// Copy this file to a folder OUTSIDE public_html on Hostinger, for example:
//   /home/<your-user>/irifly-config/mail.php      (public_html is /home/<your-user>/public_html)
// then fill in the values. Never commit the filled-in copy anywhere.
return [
    // Where enquiries are delivered, and who they come from (use a mailbox on your own domain).
    'to'        => '',          // e.g. the inbox that should receive enquiries
    'from'      => '',          // e.g. a mailbox on irifly.com created in Hostinger hPanel
    'from_name' => 'Irifly website',

    // SMTP (Hostinger: smtp.hostinger.com, port 465, ssl). Leave host empty to use PHP mail() instead.
    'smtp_host'   => 'smtp.hostinger.com',
    'smtp_port'   => 465,
    'smtp_secure' => 'ssl',     // 'ssl' for 465, 'tls' for 587
    'smtp_user'   => '',
    'smtp_pass'   => '',

    // Rate limit: at most this many messages per IP address per window.
    'rate_limit'  => 5,
    'rate_window' => 3600,      // seconds

    // Only accept posts from these origins.
    'allowed_origins' => ['https://irifly.com', 'https://www.irifly.com'],
];
