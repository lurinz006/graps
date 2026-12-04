<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class OfficerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('officers')->truncate();

        // 12 ZCPO Police Stations mapping to all 98 Zamboanga City Barangays
        $stationJurisdiction = [
            'PS 01' => ['Vitali', 'Tagasilay', 'Tictapul', 'Licomo', 'Mangusu', 'Sibulao', 'Tigbalabag', 'Limaong', 'Tumitus'],
            'PS 02' => ['Curuan', 'Manicahan', 'Lamisahan', 'Cacao', 'Calabasa', 'Victoria', 'Buenavista', 'Latuan', 'Taguiti', 'Lubigan'],
            'PS 03' => ['Sangali', 'Bolong', 'Bunguiao', 'Dulian (Upper Bunguiao)', 'Panubigan', 'Quiniput', 'Lapakan'],
            'PS 04' => ['Culianan', 'Pasobolong', 'Mercedes', 'Guisao', 'Cabaluay', 'Talabaan', 'Landang Gua', 'Landang Laum', 'Pangapuyan', 'Muti', 'Lanzones', 'Manalipa', 'Pasilmanta', 'Tumalutab', 'Tigtabon'],
            'PS 05' => ['Divisoria', 'Lunzuran', 'Putik', 'Boalan', 'Lumayang', 'Dulian (Upper Pasonanca)', 'Lumbangan', 'Salaan', 'Zambowood', 'Tolosa'],
            'PS 06' => ['Tetuan', 'Canelar', 'Guiwan', 'Mampang', 'Tugbungan', 'Kasanyangan'],
            'PS 07' => ['Santa Maria', 'Pasonanca', 'Tumaga', 'Cabatangan', 'Dita', 'Capisan'],
            'PS 08' => ['Sinunuc', 'Calarian', 'Upper Calarian', 'Malagutay', 'Maasin', 'Pamucutan', 'Taluksangay'],
            'PS 09' => ['Ayala', 'Talisayan', 'Recodo', 'Cawit', 'Tulungatung'],
            'PS 10' => ['Labuan', 'Sinubung', 'Patalon', 'Limpapa', 'La Paz', 'Baluno'],
            'PS 11' => ['San Jose Gusu', 'San Roque', 'San Jose Cawa-cawa', 'Campo Islam', 'Baliwasan'],
            'PS 12' => [
                'Talon-talon', 'Santa Catalina', 'Santa Barbara', 'Camino Nuevo', 'Santo Niño',
                'Arena Blanco', 'Rio Hondo', 'Mariki', 'Busay',
                'Barangay Zone I', 'Barangay Zone II', 'Barangay Zone III', 'Barangay Zone IV',
            ],
        ];

        $firstNames = ['Juan', 'Pedro', 'Maria', 'Jose', 'Manuel', 'Ramon', 'Antonio', 'Francisco', 'Rolando', 'Lorence', 'Al-Ghazali', 'Sarah', 'Jessica', 'Michael', 'Christopher', 'David', 'Ryan', 'Efraim', 'Mohammad', 'Fatima', 'Eduardo', 'Arnel', 'Danilo', 'Grace', 'Leah'];
        $lastNames = ['Santos', 'Reyes', 'Cruz', 'Diaz', 'Gonzales', 'Bautista', 'Aquino', 'Marquez', 'Torres', 'Salazar', 'Lim', 'Tan', 'Abdullah', 'Jamil', 'Garcia', 'Villanueva', 'Fernandez', 'Flores', 'Bernardo', 'Ramos', 'Mendoza', 'Delos Santos', 'Navarro'];
        $ranks = ['Patrolman', 'Patrolwoman', 'Police Corporal', 'Police Staff Sergeant', 'Police Master Sergeant', 'Police Senior Master Sergeant', 'Police Chief Master Sergeant', 'Police Lieutenant', 'Police Captain'];
        $shifts = ['Day', 'Evening', 'Night'];

        $officers = [];
        $counter = 1;

        foreach ($stationJurisdiction as $ps => $localBrgys) {
            // 1 guaranteed Active officer for every barangay in this station
            foreach ($localBrgys as $brgyName) {
                $officers[] = [
                    'badge_number' => 'PCG-'.(2024000 + $counter++),
                    'full_name' => $firstNames[array_rand($firstNames)].' '.$lastNames[array_rand($lastNames)],
                    'rank' => $ranks[array_rand($ranks)],
                    'assigned_barangay' => $brgyName,
                    'shift' => $shifts[array_rand($shifts)],
                    'status' => 'Active',
                    'police_station' => $ps,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            }

            // Plus 4 standby/available officers and 1 deployed + 1 off-duty reserve per station
            for ($j = 1; $j <= 6; $j++) {
                if ($j <= 4) {
                    $assignedBrgy = null;
                    $status = 'Active';
                } elseif ($j === 5) {
                    $assignedBrgy = $localBrgys[array_rand($localBrgys)];
                    $status = 'Deployed';
                } else {
                    $assignedBrgy = null;
                    $status = 'Off-Duty';
                }

                $officers[] = [
                    'badge_number' => 'PCG-'.(2024000 + $counter++),
                    'full_name' => $firstNames[array_rand($firstNames)].' '.$lastNames[array_rand($lastNames)],
                    'rank' => $ranks[array_rand($ranks)],
                    'assigned_barangay' => $assignedBrgy,
                    'shift' => $shifts[array_rand($shifts)],
                    'status' => $status,
                    'police_station' => $ps,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            }
        }

        DB::table('officers')->insert($officers);
    }
}
