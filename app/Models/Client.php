<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    // Fields that can be mass assigned
    protected $fillable = [
        'full_name',
        'email',
        'phone',
        'company_name',
        'status',
        'staff_user_id',
    ];

    // Cast these to proper types
    protected $casts = [
        'staff_user_id' => 'integer',
    ];

    // Get the staff user assigned to this client
    public function staff()
    {
        return $this->belongsTo(User::class, 'staff_user_id');
    }

    // Get all services for this client
    public function services()
    {
        return $this->belongsToMany(Service::class)
            ->withPivot('status')
            ->withTimestamps();
    }
}
