<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('make-admin {email : The email address of the user to make admin}')]
#[Description('Make a user an admin by their email address')]
class MakeAdminCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $email = $this->argument('email');
        
        $user = \App\Models\User::where('email', $email)->first();
        
        if (!$user) {
            $this->error("User with email {$email} not found.");
            return 1;
        }
        
        $user->update(['role' => 'admin']);
        
        $this->info("User {$user->name} ({$user->email}) has been made an admin.");
        return 0;
    }
}
