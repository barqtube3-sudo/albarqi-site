<?php
// يستقبل نموذج «اعرض عقارك»: يحفظ الطلب خارج المجلد العام ثم يرسله إلى بريد المكتب
declare(strict_types=1);
const TO = 'info@barqiestate.com';
date_default_timezone_set('Asia/Riyadh');
$json = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
function out(int $code, array $d): never {
  global $json;
  http_response_code($code);
  header('Cache-Control: no-store');
  if ($json) { header('Content-Type: application/json; charset=utf-8'); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
  if ($code < 300) { header('Location: /add-property/?sent=1', true, 303); exit; }
  header('Content-Type: text/html; charset=utf-8');
  echo '<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>', htmlspecialchars($d['error'] ?? 'تعذر الإرسال'), '</p><p><a href="/add-property/">ارجع إلى النموذج</a></p></html>';
  exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: /add-property/', true, 303); exit; }
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) out(403, ['error' => 'الطلب غير مقبول']);

function field(string $k, int $max): string {
  $v = $_POST[$k] ?? '';
  if (!is_string($v) || !preg_match('//u', $v)) return '';
  $v = trim(preg_replace('/[\p{C}\s]+/u', ' ', $v));
  return preg_match('/^.{0,' . $max . '}/us', $v, $m) ? $m[0] : '';
}
function digits(string $s): string { return strtr($s, ['٠'=>'0','١'=>'1','٢'=>'2','٣'=>'3','٤'=>'4','٥'=>'5','٦'=>'6','٧'=>'7','٨'=>'8','٩'=>'9','٫'=>'.']); }
function number(string $s): ?float { $s = preg_replace('/[,٬،\s]/u', '', digits($s)); return is_numeric($s) && $s > 0 && $s < 1e11 ? (float)$s : null; }

// خانة مخفية لا يراها الزائر، تملؤها البرامج الآلية فقط
if (field('website', 50) !== '') out(200, ['ok' => true]);

$TYPES = ['فيلا','شقة','دور','ملحق أو روف','أرض سكنية','أرض تجارية','أرض زراعية','عمارة','محل أو مكتب','نوع آخر'];
$name = field('name', 80); $deal = field('deal', 20); $type = field('type', 30); $city = field('city', 60); $area_name = field('district', 80);
$phone = preg_replace('/[^\d+]/', '', digits(field('phone', 25)));
$phone = preg_replace('/^(\+|00)/', '', $phone);
if (preg_match('/^(?:966)?0?(5\d{8})$/', $phone, $m)) $phone = '966' . $m[1];
$size = number(field('area', 20)); $price = number(field('price', 25)); $loc = field('location', 400);
$bad = [];
if (preg_match_all('/./us', $name) < 2) $bad[] = 'name';
if (!preg_match('/^\d{9,15}$/', $phone) || (str_starts_with($phone, '966') && !preg_match('/^966[15]\d{8}$/', $phone))) $bad[] = 'phone';
if (!in_array($deal, ['للبيع', 'للإيجار'], true)) $bad[] = 'deal';
if (!in_array($type, $TYPES, true)) $bad[] = 'type';
if ($city === '') $bad[] = 'city';
if ($area_name === '') $bad[] = 'district';
if ($size === null) $bad[] = 'area';
if ($price === null) $bad[] = 'price';
if ($loc !== '' && !preg_match('~^https://[^\s<>"]+$~', $loc)) $bad[] = 'location';
if ($bad) out(422, ['error' => 'راجع الخانات المطلوبة', 'fields' => $bad]);

$dir = dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/leads';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) error_log('leads: cannot create folder');
// ثمانية طلبات في الساعة كحد أقصى من الجهاز نفسه
$rl = $dir . '/.rate'; $h = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Y-m-d')); $now = time(); $fh = @fopen($rl, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
  $r = json_decode(stream_get_contents($fh) ?: '[]', true) ?: [];
  $r = array_values(array_filter($r, fn($x) => is_array($x) && $x[1] > $now - 3600));
  $n = count(array_filter($r, fn($x) => $x[0] === $h));
  if ($n < 8) $r[] = [$h, $now];
  ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($r)); flock($fh, LOCK_UN); fclose($fh);
  if ($n >= 8) out(429, ['error' => 'وصلتنا طلبات كثيرة من هذا الجهاز. حاول لاحقاً أو راسلني على واتساب']);
}
$fmt = fn(float $x) => rtrim(rtrim(number_format($x, 2, '.', ','), '0'), '.');
$id = date('ymd-His') . '-' . substr(bin2hex(random_bytes(3)), 0, 4);
$rec = ['id'=>$id,'at'=>date('c'),'name'=>$name,'phone'=>$phone,'deal'=>$deal,'type'=>$type,'city'=>$city,'district'=>$area_name,'area'=>$size,'price'=>$price,'location'=>$loc];
$saved = @file_put_contents($dir . '/leads.jsonl', json_encode($rec, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX) !== false;
if ($saved) @chmod($dir . '/leads.jsonl', 0600);

$body = implode("\r\n", ["طلب جديد من صفحة «اعرض عقارك» في الموقع", '', "الاسم: $name", "الجوال: +$phone", "واتساب: https://wa.me/$phone", '', "العقار: $type $deal", "المدينة: $city", "الحي: $area_name", 'المساحة: ' . $fmt($size) . ' م²', 'السعر المطلوب: ' . $fmt($price) . ' ريال' . ($deal === 'للإيجار' ? ' سنوياً' : ''), 'الموقع: ' . ($loc !== '' ? $loc : 'لم يُحدد'), '', "رقم الطلب: $id"]);
$enc = fn(string $s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
$subject = implode("\r\n ", array_map($enc, mb_str_split("عقار جديد من الموقع: $type $deal - $area_name", 18)));
$mailed = @mail(TO, $subject, chunk_split(base64_encode($body)), implode("\r\n", ['From: ' . $enc('موقع البارقي') . ' <' . TO . '>', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64']), '-f' . TO);
if (!$mailed) error_log("leads: mail failed for $id");
if (!$saved && !$mailed) out(500, ['error' => 'تعذر الإرسال الآن']);
out(200, ['ok' => true, 'id' => $id]);
