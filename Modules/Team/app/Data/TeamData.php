<?php

namespace Modules\Team\Data;

use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Attributes\Validation\BooleanType;
use Spatie\LaravelData\Attributes\Validation\File;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\Rule;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

class TeamData extends Data
{
    public function __construct(
        #[Required, StringType, Rule('min:2', 'max:255')]
        public string $name,

        #[Required, StringType, Rule('max:255')]
        public string $position,

        #[Nullable, StringType, Rule('max:255')]
        public ?string $linked_in,

        #[Nullable, StringType, Rule('max:255')]
        public ?string $facebook,

        #[Nullable, File, Rule('mimes:jpeg,jpg,png,gif', 'max:2048')]
        public ?UploadedFile $avatar,

        #[Nullable, BooleanType]
        public ?bool $published = true,
    ) {}
}
