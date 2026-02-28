<?php

namespace Modules\Shop\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Modules\Core\Http\Requests\DeleteMultiRequest;
use Modules\Shop\Models\Product;
use Modules\Shop\Models\ShopCategory;
use Modules\Shop\Repositories\Product\ProductRepository;

class ProductController extends Controller
{
    public function __construct(protected ProductRepository $productRepository)
    {
        $this->setActive('shop');
        $this->setActive('products');
    }

    public function index()
    {
        $model = $this->productRepository->all([
            'id', 'title', 'slug', 'image', 'status', 'featured', 'visits', 'category_id', 'price', 'created_at',
        ]);

        return view('shop::admin.product.index', compact('model'));
    }

    public function create()
    {
        $categories = ShopCategory::all();

        return view('shop::admin.product.create', compact('categories'));
    }

    public function store(Request $request): RedirectResponse
    {
        $data = [
            'title' => $request->input('title'),
            'slug' => $request->input('slug'),
            'description' => $request->input('description'),
            'content' => $request->input('content'),
            'keywords' => $request->input('keywords'),
            'image' => $request->file('img'),
            'status' => $request->has('publish') ? 'Published' : 'Archived',
            'featured' => $request->boolean('featured'),
            'category_id' => $request->input('category_id'),
            'price' => $request->input('price'),
        ];
        $this->productRepository->store($data);

        return redirect()->route('admin.products.index');
    }

    public function edit(Product $product)
    {
        $categories = ShopCategory::all();

        return view('shop::admin.product.edit', compact('product', 'categories'));
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = [
            'title' => $request->input('title'),
            'slug' => $product->slug,
            'description' => $request->input('description'),
            'content' => $request->input('content'),
            'keywords' => $request->input('keywords'),
            'image' => $request->file('img'),
            'status' => $request->has('publish') ? 'Published' : 'Archived',
            'featured' => $request->boolean('featured'),
            'category_id' => $request->input('category_id'),
            'price' => $request->input('price'),
        ];
        $this->productRepository->update($data, $product);

        return redirect()->route('admin.products.index');
    }

    public function deleteMulti(DeleteMultiRequest $request): RedirectResponse
    {
        $this->productRepository->deleteMulti($request->input('ids'));

        return back();
    }
}
