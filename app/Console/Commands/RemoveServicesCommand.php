<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('remove-sample-services')]
#[Description('Remove sample services from the database')]
class RemoveServicesCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $services = [
            'Cloud Hosting',
            'Database Management',
            'Digital Transformation',
            'IT Support',
            'Mobile App Development',
            'Network Infrastructure',
            'SEO Optimization',
            'Security Consulting'
        ];
        
        $removedCount = 0;
        
        foreach ($services as $serviceName) {
            $service = \App\Models\Service::where('name', $serviceName)->first();
            
            if ($service) {
                $service->delete();
                $this->info("Removed service: {$service->name}");
                $removedCount++;
            } else {
                $this->warn("Service not found: {$serviceName}");
            }
        }
        
        $this->info("Successfully removed {$removedCount} services.");
        return 0;
    }
}
