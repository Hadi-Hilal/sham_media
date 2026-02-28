<?php

namespace Modules\Slides\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Slide extends Model
{
    use HasTranslations;

    public array $translatable = ['title', 'text', 'btn_text'];

    protected $fillable = [
        'image',
        'rank',
        'title',
        'text',
        'btn_text',
        'btn_link',
        'status',
    ];
}
