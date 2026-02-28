<?php

namespace Modules\Testimonial\Enums;

enum TestimonialStatus: string
{
    case PENDING = 'Pending';
    case APPROVED = 'Approved';
    case CANCELED = 'Canceled';

    public static function getStatus(): array
    {
        return array_map(
            fn (self $status) => [$status->value => __($status->value)],
            self::cases()
        );
    }
}
