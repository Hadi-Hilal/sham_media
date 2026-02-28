<?php

namespace Modules\Support\app\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use Modules\Core\Http\Requests\DeleteMultiRequest;
use Modules\Support\app\Exports\ComplaintExport;
use Modules\Support\Models\Complaint;

class ComplaintController extends Controller
{
    public function __construct()
    {
        $this->setActive('support');
        $this->setActive('complaints');
    }

    public function index(Request $request)
    {
        $query = Complaint::with('branch')->latest();
        $status = $request->query('status');
        if (in_array($status, ['pending', 'resolved'])) {
            $query->where('status', $status);
        }
        $model = $query->paginate(config('core.page_size'));

        return view('support::admin.complaint.index', compact('model', 'status'));
    }

    public function export(Request $request)
    {
        $status = $request->query('status');
        $filename = 'complaints_'.($status ? $status.'_' : '').date('Y-m-d_His').'.xlsx';

        return Excel::download(new ComplaintExport($status), $filename);
    }

    public function deleteMulti(DeleteMultiRequest $request): RedirectResponse
    {
        Complaint::destroy($request->ids);
        session()->flushMessage(true);

        return back();
    }

    public function resolve(Complaint $complaint): RedirectResponse
    {
        $complaint->update([
            'status' => 'resolved',
            'resolved_at' => now(),
        ]);
        session()->flushMessage(true);

        return redirect()->route('admin.complaints.index', ['status' => 'resolved']);
    }
}
