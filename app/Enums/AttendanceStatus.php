<?php

namespace App\Enums;

enum AttendanceStatus: string
{
    case actif = 'present';
    case absent = 'absent';
    case retard = 'retard';
}
