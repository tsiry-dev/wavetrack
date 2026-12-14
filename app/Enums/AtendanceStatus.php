<?php

namespace App\Enums;

enum AtendanceStatus: string
{
    case actif = 'present';
    case absent = 'absent';
    case retard = 'retard';
    case justifier = 'justifier';
}
