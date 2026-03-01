<?php

namespace Modules\Services\Models;

use App\Support\MediaUrl;
use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Service extends Model
{
    use HasTranslations;

    public $translatable = ['title', 'description', 'content', 'keywords'];

    protected $appends = ['image_link'];

    protected $fillable = ['title', 'service_category_id', 'slug', 'description', 'content', 'image', 'status', 'keywords', 'featured', 'visits', 'ordering'];

    protected $casts = [
        'featured' => 'boolean',
        'visits' => 'integer',
        'ordering' => 'integer',
    ];

    public function category()
    {
        return $this->belongsTo(ServiceCategory::class, 'service_category_id');
    }

    public function features()
    {
        return $this->hasMany(ServiceFeature::class)->orderBy('ordering');
    }

    public function scopeFeatured($q)
    {
        $q->where('status', 'Published')->where('featured', 1);
    }

    public function scopePublished($q)
    {
        $q->where('status', 'Published');
    }

    public function getImageLinkAttribute()
    {
        return MediaUrl::fromStorage($this->attributes['image'] ?? null);
    }
}
