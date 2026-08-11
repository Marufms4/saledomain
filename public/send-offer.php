<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data || empty($data['name']) || empty($data['email'])) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Name and Email are required."]);
    exit();
}

$name = htmlspecialchars($data['name']);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars($data['phone'] ?? 'N/A');
$company = htmlspecialchars($data['company'] ?? 'N/A');
$offerAmount = htmlspecialchars($data['offerAmount'] ?? 'Not specified');
$currency = htmlspecialchars($data['currency'] ?? 'USD');
$message = nl2br(htmlspecialchars($data['message'] ?? 'No message provided.'));

$to = "marufsm4@gmail.com";
$subject = "🔥 NEW OFFER: gulfproperty.media - $" . $offerAmount . " USD from " . $name;

$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: gulfproperty.media Leads <property@0xmaruf.info>" . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";

$body = '
<div style="font-family: Arial, sans-serif; background-color: #070B0E; color: #F0F4F8; padding: 25px; border-radius: 10px;">
  <h2 style="color: #D4AF37; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">
    🏰 New Domain Acquisition Offer for gulfproperty.media
  </h2>
  
  <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
    <tr>
      <td style="padding: 10px; font-weight: bold; color: #94A3B8; width: 180px;">Offer Amount:</td>
      <td style="padding: 10px; font-size: 1.2rem; color: #34D399; font-weight: bold;">$' . $offerAmount . ' ' . $currency . '</td>
    </tr>
    <tr>
      <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Buyer Name:</td>
      <td style="padding: 10px; color: #FFFFFF;">' . $name . '</td>
    </tr>
    <tr>
      <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Email Address:</td>
      <td style="padding: 10px; color: #FFFFFF;"><a href="mailto:' . $email . '" style="color: #D4AF37;">' . $email . '</a></td>
    </tr>
    <tr>
      <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Phone / WhatsApp:</td>
      <td style="padding: 10px; color: #FFFFFF;">' . $phone . '</td>
    </tr>
    <tr>
      <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Company / Entity:</td>
      <td style="padding: 10px; color: #FFFFFF;">' . $company . '</td>
    </tr>
    <tr>
      <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Comments / Notes:</td>
      <td style="padding: 10px; color: #FFFFFF;">' . $message . '</td>
    </tr>
  </table>
  <hr style="border: 0; border-top: 1px solid rgba(212,175,55,0.3); margin: 20px 0;" />
  <p style="font-size: 0.85rem; color: #94A3B8;">Sent automatically from gulfproperty.media landing page.</p>
</div>';

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(["success" => true, "message" => "Offer sent successfully!"]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "Failed to send email via cPanel mail handler."]);
}
?>
