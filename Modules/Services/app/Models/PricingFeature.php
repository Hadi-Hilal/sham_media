<?php

namespace Modules\Services\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class PricingFeature extends Model
{
    use HasTranslations;

    public $translatable = ['name'];

    protected $fillable = [
        'pricing_id',
        'name',
        'is_included',
    ];

    protected $casts = [
        'is_included' => 'boolean',
    ];

    public function pricing()
    {
        return $this->belongsTo(Pricing::class);
    }
}
