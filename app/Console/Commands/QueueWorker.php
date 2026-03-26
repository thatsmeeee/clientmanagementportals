<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:queue-worker')]
#[Description('Run queue worker with proper configuration for imports')]
class QueueWorker extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Starting queue worker for imports...');
        
        // Run the queue worker specifically for imports queue
        $this->call('queue:work', [
            '--queue' => 'imports,default',
            '--sleep' => 3,
            '--tries' => 3,
            '--timeout' => 300,
            '--memory' => 256,
        ]);
    }
}
