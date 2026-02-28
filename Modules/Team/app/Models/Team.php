<?php

namespace Modules\Team\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Team extends Model
{
    use HasTranslations;

    public $translatable = ['name', 'position'];

    protected $appends = ['avatar_link'];

    protected $fillable = [
        'name', 'position', 'linked_in', 'facebook', 'avatar', 'status',
    ];

    public function getAvatarLinkAttribute()
    {
        if ($this->attributes['avatar']) {
            $path = asset('storage/'.$this->attributes['avatar']);
        } else {
            $path = asset('images/blank.png');
        }

        return $path;
    }
}
