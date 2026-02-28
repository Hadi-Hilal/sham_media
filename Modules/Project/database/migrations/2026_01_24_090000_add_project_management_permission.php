<?php

use Illuminate\Database\Migrations\Migration;
use Spatie\Permission\Models\Permission;

return new class extends Migration
{
    public function up(): void
    {
        if (! Permission::where('name', 'Project Management')->exists()) {
            Permission::create([
                'name' => 'Project Management',
                'guard_name' => 'web',
            ]);
        }
    }

    public function down(): void
    {
        Permission::where('name', 'Project Management')->delete();
    }
};
