<?php

namespace Modules\Project\Models;

use Illuminate\Database\Eloquent\Model;
use Modules\Base\Models\Client;
use Modules\Services\Models\Service;
use Spatie\Translatable\HasTranslations;

class Project extends Model
{
    use HasTranslations;

    public array $translatable = ['title', 'description', 'content', 'keywords'];

    protected $appends = ['image_link', 'slides_links'];

    protected $fillable = [
        'image',
        'slides',
        'service_id',
        'client_id',
        'title',
        'slug',
        'description',
        'keywords',
        'content',
        'delivery_date',
        'location',
        'status',
        'featured',
        'visits',
    ];

    protected $casts = [
        'slides' => 'array',
        'delivery_date' => 'date',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class, 'service_id');
    }

    public function client()
    {
        return $this->belongsTo(Client::class, 'client_id');
    }

    public function getImageLinkAttribute(): string
    {
        if ($this->attributes['image']) {
            return asset('storage/'.$this->attributes['image']);
        }

        return asset('images/blank.png');
    }

    public function getSlidesLinksAttribute(): array
    {
        $slides = $this->slides ?? [];

        return array_values(array_map(
            static fn (string $slide) => asset('storage/'.$slide),
            $slides
        ));
    }
}
