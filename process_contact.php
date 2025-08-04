<?php
header('Content-Type: application/json'); // إرسال استجابة JSON

$response = array('success' => false, 'message' => 'حدث خطأ غير معروف.');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // تحديد البريد الإلكتروني الذي ستصل إليه الرسائل
    $receiving_email = "blendagency1@gmail.com"; // تأكدي من أن هذا هو بريدك الإلكتروني الفعلي

    // استلام البيانات من النموذج
    $name = isset($_POST['name']) ? htmlspecialchars(strip_tags(trim($_POST['name']))) : '';
    $email = isset($_POST['email']) ? htmlspecialchars(strip_tags(trim($_POST['email']))) : '';
    $phone = isset($_POST['phone']) ? htmlspecialchars(strip_tags(trim($_POST['phone']))) : '';
    $subject = isset($_POST['subject']) ? htmlspecialchars(strip_tags(trim($_POST['subject']))) : '';
    $message = isset($_POST['message']) ? htmlspecialchars(strip_tags(trim($_POST['message']))) : '';

    // التحقق من أن الحقول المطلوبة ليست فارغة
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        $response['message'] = 'الرجاء ملء جميع الحقول المطلوبة.';
        echo json_encode($response);
        exit;
    }

    // التحقق من صحة البريد الإلكتروني
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = 'صيغة البريد الإلكتروني غير صحيحة.';
        echo json_encode($response);
        exit;
    }

    // بناء محتوى البريد الإلكتروني
    $email_subject = "رسالة جديدة من موقع Blend: " . $subject;
    $email_body = "الاسم: " . $name . "\n";
    $email_body .= "البريد الإلكتروني: " . $email . "\n";
    if (!empty($phone)) {
        $email_body .= "رقم الهاتف: " . $phone . "\n";
    }
    $email_body .= "الموضوع: " . $subject . "\n\n";
    $email_body .= "الرسالة:\n" . $message . "\n";

    // رؤوس البريد الإلكتروني (Headers)
    $headers = "From: " . $name . " <" . $email . ">\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/plain; charset=UTF-8\r\n"; // تأكد من دعم الأحرف العربية

    // إرسال البريد الإلكتروني
    if (mail($receiving_email, $email_subject, $email_body, $headers)) {
        $response['success'] = true;
        $response['message'] = 'تم استلام رسالتك بنجاح!';
    } else {
        $response['message'] = 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.';
        // يمكنك هنا تسجيل الخطأ في ملف logs لمزيد من التفاصيل
        error_log("Failed to send email from contact form. Recipient: $receiving_email, Subject: $email_subject");
    }

} else {
    $response['message'] = 'طريقة الطلب غير صالحة.';
}

echo json_encode($response); // إرجاع الاستجابة كـ JSON
?>