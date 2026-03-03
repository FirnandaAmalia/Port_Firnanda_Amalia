<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Balikin ke Inertia bray, biar Welcome.jsx lu yang dipanggil
Route::get('/', function () {
    return Inertia::render('Welcome');
});