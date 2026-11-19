<?php

namespace App\Enums;

enum WaveStatus: string
{
    case Planifier = 'planifier';
    case En_cours = 'en_cours';
    case Terminer = 'terminer';
}