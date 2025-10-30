<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Database\QueryException;

class AuthService
{
    public function createUser(array $userData): array
    {
        try {
            $user = User::create([
                'name' => $userData['name'],
                'email' => $userData['email'],
                'password' => Hash::make($userData['password'])
            ]);

            $token = $user->createToken('auth-token')->plainTextToken;

            return [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'created_at' => $user->created_at
                ],
                'token' => $token
            ];
        } catch (QueryException $e) {
            if ($e->getCode() === '23000') {
                throw new \Exception('Email ya existe');
            }
            throw new \Exception('Error al crear usuario');
        }
    }

    public function authenticateUser(string $email, string $password): ?array
    {
        $user = User::where('email', $email)->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return null;
        }

        $user->tokens()->delete();

        $token = $user->createToken('auth-token')->plainTextToken;

        return [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'created_at' => $user->created_at
            ],
            'token' => $token
        ];
    }

    public function revokeToken(User $user): void
    {
        $user->tokens()->delete();
    }
}