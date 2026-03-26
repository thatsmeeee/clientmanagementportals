<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class Import extends Model
{
    use HasFactory;

    protected $fillable = [
        'filename',
        'status',
        'imported_count',
        'skipped_count',
        'errors',
        'started_by',
    ];

    protected $casts = [
        'errors' => 'array',
        'imported_count' => 'integer',
        'skipped_count' => 'integer',
    ];

    protected static function booted()
    {
        static::addGlobalScope('newest_first', function (Builder $builder) {
            $builder->orderBy('created_at', 'desc');
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'started_by');
    }
}
