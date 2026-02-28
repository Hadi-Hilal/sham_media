<?php

namespace Modules\Base\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Client extends Model
{
    use HasTranslations;

    /**
     * The attributes that are translatable.
     *
     * @var array<int, string>
     */
    public array $translatable = ['name'];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'client_category_id',
        'image',
        'name',
        'link',
    ];

    public function category()
    {
        return $this->belongsTo(ClientCategory::class, 'client_category_id');
    }
}
