<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Services\AuthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;


class AuthController extends Controller
{
    protected AuthService $authService;

    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }

    public function register(RegisterRequest $request): JsonResponse
    {
        try {
            $result = $this->authService->createUser($request->validated());

            return $this->successResponse(
                [
                    'user' => $result['user'],
                    'token' => $result['token']
                ],
                'Usuario creado correctamente',
                201
            );
        } catch (\Exception $e) {
            return $this->errorResponse(
                'Falló el registro',
                ['general' => [$e->getMessage()]],
                500
            );
        }
    }

    public function login(LoginRequest $request): JsonResponse
    {
        try {
            $result = $this->authService->authenticateUser(
                $request->validated()['email'],
                $request->validated()['password']
            );

            if (!$result) {
                return $this->errorResponse(
                    'Credenciales incorrectas',
                    ['credentials' => ['Las credenciales proporcionadas son incorrectas.']],
                    401
                );
            }

            return $this->successResponse(
                [
                    'user' => $result['user'],
                    'token' => $result['token']
                ],
                'Inicio de sesión correcto',
                200
            );
        } catch (\Exception $e) {
            return $this->errorResponse(
                'Error de inicio de sesión',
                ['general' => [$e->getMessage()]],
                500
            );
        }
    }

    public function logout(Request $request): JsonResponse
    {
        try {
            $this->authService->revokeToken($request->user());
            
            return $this->successResponse(null, 'Cierre de sesión exitoso',200);
        } catch (\Exception $e) {
            return $this->errorResponse(
                'Error en cierre de sesión',
                ['general' => [$e->getMessage()]],
                500
            );
        }
    }
}
