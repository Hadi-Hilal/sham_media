<?php

namespace Modules\Services\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class ServiceFeature extends Model
{
    use HasTranslations;

    public $translatable = ['title', 'description'];

    protected $fillable = [
        'service_id',
        'title',
        'description',
        'icon',
        'ordering',
    ];

    protected $casts = [
        'ordering' => 'integer',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
