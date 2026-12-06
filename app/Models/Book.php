<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
class Book extends Model {
 protected $fillable=['title','author','publisher','year','isbn','description','stock','cover_path','cover_name'];
 protected $hidden=['cover_path'];
 protected $appends=['cover_url'];
 public function getCoverUrlAttribute(): ?string { return $this->cover_path ? url("/api/books/{$this->id}/cover") : null; }
 public function loans(): HasMany { return $this->hasMany(Loan::class); }
}