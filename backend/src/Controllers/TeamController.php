<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Repositories\TeamRepository;

class TeamController
{
    private TeamRepository $repository;

    public function __construct(?TeamRepository $repository = null)
    {
        $this->repository = $repository ?? new TeamRepository();
    }

    public function index(Request $request): Response
    {
        $type = $request->query('type');
        if (!empty($type)) {
            $members = $this->repository->getTeamMembers((string)$type);
            return Response::jsonSuccess($members);
        }

        // Return all active members
        $allMembers = $this->repository->getTeamMembers();

        // Support both flat list and legacy grouped format
        $legacyGrouped = $this->repository->getGroupedTeam();

        return Response::jsonSuccess($allMembers, 200, [
            'leadership'          => $legacyGrouped['leadership'],
            'technicalCommittees' => $legacyGrouped['technical_committees'],
        ]);
    }
}
