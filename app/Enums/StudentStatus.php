<?php

namespace App\Enums;

enum StudentStatus: string
{
    case actif = 'actif';
    case en_difficulte = 'en_difficulte';
    case abandonne = 'abandonne';
}
