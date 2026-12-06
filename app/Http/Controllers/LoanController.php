<?php
namespace App\Http\Controllers;
use App\Models\Book; use App\Models\Loan; use Illuminate\Http\Request; use Illuminate\Support\Facades\DB;
class LoanController extends Controller {
 public function index(Request $r){return response()->json(Loan::with('book')->where('user_id',$r->user()->id)->latest()->get());}
 public function store(Request $r){$d=$r->validate(['book_id'=>'required|exists:books,id']);$loan=DB::transaction(function()use($r,$d){$b=Book::whereKey($d['book_id'])->lockForUpdate()->firstOrFail();if($b->stock<1)return null;$b->decrement('stock');return Loan::create(['user_id'=>$r->user()->id,'book_id'=>$b->id,'status'=>'Dipinjam']);});if(!$loan)return response()->json(['message'=>'Stok buku sedang habis'],409);return response()->json($loan->load('book'),201);}
 public function returnBook(Request $r,$id){$loan=Loan::where('user_id',$r->user()->id)->findOrFail($id);if($loan->status==='Dikembalikan')return response()->json(['message'=>'Buku sudah dikembalikan'],409);DB::transaction(function()use($loan){$loan->update(['status'=>'Dikembalikan','returned_at'=>now()]);$loan->book()->increment('stock');});return response()->json($loan->fresh()->load('book'));}
 public function destroy(Request $r, $id)
{
    $loan = Loan::where('user_id', $r->user()->id)
                ->findOrFail($id);

    DB::transaction(function () use ($loan) {

        // Jika buku masih dipinjam, stok dikembalikan
        if ($loan->status === 'Dipinjam') {
            $loan->book()->increment('stock');
        }

        // Hapus riwayat peminjaman
        $loan->delete();
    });

    return response()->json([
        'message' => 'Riwayat peminjaman berhasil dihapus'
    ]);
}
}