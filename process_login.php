<?php
header('Content-Type: application/json');

$response = ['success' => false, 'message' => 'خطأ غير معروف.'];

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // استلام البيانات كـ JSON (لأننا نرسلها بـ JSON.stringify في الواجهة الأمامية)
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    $username_email = $data['username_email'] ?? '';
    $password = $data['password'] ?? '';

    // *** هنا يجب أن يتم التحقق الفعلي من قاعدة البيانات ***
    // هذا مجرد مثال بسيط جدًا للمقارنة، وليس آمنًا للإنتاج.
    // يجب أن تتحقق من البريد الإلكتروني/اسم المستخدم وكلمة المرور المشفرة في قاعدة بياناتك.

    if ($username_email === 'test@example.com' && $password === 'password123') {
        $response['success'] = true;
        $response['message'] = 'تم تسجيل الدخول بنجاح!';
        // هنا يمكنك تعيين جلسات (sessions) أو رموز JWT للمصادقة
    } else {
        $response['message'] = 'اسم المستخدم/البريد الإلكتروني أو كلمة المرور غير صحيحة.';
    }
} else {
    $response['message'] = 'طريقة الطلب غير صالحة.';
}

echo json_encode($response);
?>