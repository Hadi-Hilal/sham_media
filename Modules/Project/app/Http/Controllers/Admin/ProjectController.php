<?php

namespace Modules\Project\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Modules\Base\Models\Client;
use Modules\Core\Http\Requests\DeleteMultiRequest;
use Modules\Project\Enums\ProjectStatus;
use Modules\Project\Http\Requests\ProjectStoreRequest;
use Modules\Project\Http\Requests\ProjectUpdateRequest;
use Modules\Project\Models\Project;
use Modules\Project\Repositories\Project\ProjectRepository;
use Modules\Services\Models\Service;

class ProjectController extends Controller
{
    protected ProjectRepository $projectRepository;

    public function __construct(ProjectRepository $projectRepository)
    {
        $this->projectRepository = $projectRepository;

        $this->setActive('projects');
    }

    public function index()
    {
        $model = $this->projectRepository->all([
            'id', 'title', 'slug', 'image', 'status', 'featured', 'visits', 'service_id', 'client_id', 'created_at',
        ]);

        return view('project::admin.project.index', compact('model'));
    }

    public function create()
    {
        $services = Service::select('id', 'title')->latest()->get();
        $clients = Client::select('id', 'name')->latest()->get();

        return view('project::admin.project.create', compact('services', 'clients'));
    }

    public function store(ProjectStoreRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['image'] = $request->file('img');
        $data['slides'] = $request->file('slides', []);
        $data['status'] = $request->has('publish') ? ProjectStatus::PUBLISHED : ProjectStatus::ARCHIVED;
        $data['featured'] = $request->boolean('featured');

        $this->projectRepository->store($data);

        return redirect()->route('admin.projects.index');
    }

    public function edit(Project $project)
    {
        $services = Service::select('id', 'title')->latest()->get();
        $clients = Client::select('id', 'name')->latest()->get();

        return view('project::admin.project.edit', compact('project', 'services', 'clients'));
    }

    public function update(ProjectUpdateRequest $request, Project $project): RedirectResponse
    {
        $data = $request->validated();
        $data['image'] = $request->file('img');
        $data['slides'] = $request->file('slides', []);
        $data['slug'] = $project->slug;
        $data['status'] = $request->has('publish') ? ProjectStatus::PUBLISHED : ProjectStatus::ARCHIVED;
        $data['featured'] = $request->boolean('featured');

        $this->projectRepository->update($data, $project);

        return redirect()->route('admin.projects.index');
    }

    public function deleteMulti(DeleteMultiRequest $request): RedirectResponse
    {
        $this->projectRepository->deleteMulti($request->input('ids'));

        return back();
    }
}
