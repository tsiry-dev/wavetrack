<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Image;
use Illuminate\Support\Facades\Storage;


abstract class Service
{
    public function slugger(string $str): string 
    {
        return Str::slug($str) . '-' . mt_rand(1542, 7854213);
    }

    protected function resizeAndStoreImg(
        ?UploadedFile $image,
        string $directory = 'images',
        int $size = 300,
        int $quality = 80
    ): string {
        
        $filename = Str::uuid() . '.webp';
        
        return Image::fromUpload($image)
            ->cover($size, $size)
            ->toWebp()
            ->quality($quality)
            ->storePubliclyAs($directory, $filename, 'public');
    }

    protected function removeImg(string $path): void
    {
        if ($path) {
           Storage::disk('public')->delete($path); 
        }
    }
}
