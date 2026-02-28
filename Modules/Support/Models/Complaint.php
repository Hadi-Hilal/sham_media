<?php

namespace Modules\Support\Models;

use Illuminate\Database\Eloquent\Model;
use Modules\Base\Models\Branch;

class Complaint extends Model
{
    protected $fillable = [
        'ip_address',
        'name',
        'mobile',
        'branch_id',
        'status',
        'resolved_at',
        'description',
        'blocked',
    ];

    protected $casts = [
        'resolved_at' => 'datetime',
        'blocked' => 'boolean',
    ];

    public function branch()
    {
        return $this->belongsTo(Branch::class);
    }
}
