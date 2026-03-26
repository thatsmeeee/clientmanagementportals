<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('remove-sample-users')]
#[Description('Remove sample users from the database')]
class RemoveUsersCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $emails = [
            'jules.smitham@example.com',
            'zcormier@example.com', 
            'manager@example.com',
            'macy.kilback@example.net'
        ];
        
        $removedCount = 0;
        
        foreach ($emails as $email) {
            $user = \App\Models\User::where('email', $email)->first();
            
            if ($user) {
                // Don't allow removing the currently authenticated admin
                if ($user->email === 'jlabunales20@gmail.com') {
                    $this->warn("Skipping admin user: {$user->email}");
                    continue;
                }
                
                $user->delete();
                $this->info("Removed user: {$user->name} ({$user->email})");
                $removedCount++;
            } else {
                $this->warn("User not found: {$email}");
            }
        }
        
        $this->info("Successfully removed {$removedCount} users.");
        return 0;
    }
}
