<?php

namespace Modules\Services\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Pricing extends Model
{
    use HasTranslations;

    public $translatable = ['title', 'description'];

    protected $fillable = [
        'service_id',
        'title',
        'description',
        'billing_cycle',
        'price',
        'is_recommended',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_recommended' => 'boolean',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function features()
    {
        return $this->hasMany(PricingFeature::class);
    }
}
