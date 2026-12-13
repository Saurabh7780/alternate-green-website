<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Repositories\SettingRepository;

class SettingController
{
    private SettingRepository $repository;

    public function __construct(?SettingRepository $repository = null)
    {
        $this->repository = $repository ?? new SettingRepository();
    }

    /**
     * List public website settings.
     */
    public function publicIndex(Request $request): Response
    {
        $settings = $this->repository->getPublicSettings();
        return Response::jsonSuccess($settings);
    }
}
