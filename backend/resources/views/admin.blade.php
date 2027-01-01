<!doctype html>
<html lang="fa" dir="rtl">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>مدیریت مرگن</title>
<style>body{font-family:tahoma,sans-serif;margin:16px}table{width:100%;border-collapse:collapse;margin-bottom:32px}td,th{border:1px solid #ccc;padding:6px;vertical-align:top;text-align:right}.d{white-space:pre-line}</style>
<h2>سفارش‌ها</h2>
<p><b>توجه:</b> مبلغ داخل «جزئیات» را مرورگر مشتری حساب کرده است؛ پیش از تأیید، خودتان کنترل کنید.</p>
<table>
<tr><th>کد</th><th>مشتری</th><th>جزئیات</th><th>وضعیت</th></tr>
@foreach ($orders as $o)
<tr>
<td dir="ltr">{{ $o->code }}<br>{{ $o->created_at }}</td>
<td>{{ $o->name }}<br>{{ $o->phone }}</td>
<td class="d">{{ $o->details }}</td>
<td><form method="post" action="/admin/orders/{{ $o->id }}">@csrf
<select name="status" aria-label="وضعیت">@foreach (['ثبت سفارش','تأیید و پرداخت','ساخت در کارگاه','کنترل کیفیت','آماده‌سازی و ارسال','تحویل و نصب'] as $i => $s)<option value="{{ $i }}" @selected($o->status == $i)>{{ $s }}</option>@endforeach</select>
<button>ثبت</button></form></td>
</tr>
@endforeach
</table>
<p>@if ($orders->previousPageUrl())<a href="{{ $orders->previousPageUrl() }}">صفحه‌ی قبل</a>@endif
@if ($orders->nextPageUrl())<a href="{{ $orders->nextPageUrl() }}">صفحه‌ی بعد</a>@endif</p>
<h2>نظرسنجی و کدهای هدیه (۲۰۰ هزار تومان)</h2>
<table>
<tr><th>کد</th><th>شماره</th><th>امتیاز</th><th>پاسخ‌ها</th><th>اعتبار</th></tr>
@php($fa = ['classic'=>'کلاسیک','warm'=>'گرم و لوکس','modern'=>'مدرن','hotel'=>'هتلی','walnut'=>'گردو','oak'=>'بلوط','white'=>'سفید','smoke'=>'دودی','sofa'=>'مبل','bed'=>'سرویس خواب','dining'=>'ناهارخوری','table'=>'میز و کنسول','instagram'=>'اینستاگرام','friend'=>'دوستان','google'=>'گوگل','shop'=>'کارگاه'])
@foreach ($surveys as $g)
<tr>
<td dir="ltr">{{ $g->code }}</td>
<td>{{ $g->phone }}</td>
<td>{{ $g->rating }} از ۵</td>
<td class="d">{{ implode('، ', array_filter([$fa[$g->mood] ?? '', $fa[$g->wood] ?? '', $fa[$g->piece] ?? '', $fa[$g->source] ?? ''])) }}
{{ $g->note }}</td>
<td>@if ($g->used_at) استفاده شده @elseif ($g->expires_at < now()) منقضی @else
<form method="post" action="/admin/gifts/{{ $g->id }}">@csrf <button>استفاده شد</button></form>@endif</td>
</tr>
@endforeach
</table>
<h2>پیام‌های پشتیبانی</h2>
<table>@foreach ($messages as $m)<tr><td>{{ $m->phone }}</td><td class="d">{{ $m->message }}</td><td dir="ltr">{{ $m->created_at }}</td></tr>@endforeach</table>
<h2>کاربران</h2>
<table>@foreach ($users as $u)<tr><td>{{ $u->name }}</td><td>{{ $u->phone }}</td><td>{{ $u->email }}</td></tr>@endforeach</table>
<h2>خبرنامه</h2>
<table>@foreach ($subscribers as $s)<tr><td>{{ $s->phone }}</td><td>{{ $s->email }}</td></tr>@endforeach</table>
</html>
