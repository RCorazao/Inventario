<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $userId = auth()->id();
        
        if ($this->isMethod('post')) {
            return [
                'nombre' => 'required|string|max:255',
                'sku' => "required|string|max:50|unique:products,sku,NULL,id,usuario_id,{$userId}",
            ];
        }

        if ($this->isMethod('put') || $this->isMethod('patch')) {
            return [
                'nombre' => 'sometimes|required|string|max:255',
                'sku' => "sometimes|required|string|max:50|unique:products,sku,{$this->route('product')},id,usuario_id,{$userId}",
            ];
        }

        return [];
    }
}
