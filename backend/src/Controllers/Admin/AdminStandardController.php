<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Http\Request;
use App\Http\Response;
use App\Repositories\StandardRepository;
use App\Services\ActivityLogger;
use App\Exceptions\ValidationException;
use App\Exceptions\NotFoundException;

class AdminStandardController
{
    private StandardRepository $repo;

    public function __construct(?StandardRepository $repo = null)
    {
        $this->repo = $repo ?? new StandardRepository();
    }

    /**
     * List all assurance standards.
     */
    public function indexStandards(Request $request): Response
    {
        $filters = [
            'status' => $request->query('status'),
            'search' => $request->query('search'),
        ];

        $items = $this->repo->getAllStandards($filters);
        return Response::jsonSuccess(['items' => $items, 'total' => count($items)]);
    }

    /**
     * Get single standard with methodologies.
     */
    public function showStandard(Request $request): Response
    {
        $id = (int)$request->param('id');
        $item = $this->repo->getStandardById($id);

        if (!$item) {
            throw new NotFoundException("Standard with ID {$id} not found.");
        }

        return Response::jsonSuccess($item);
    }

    /**
     * Create new standard.
     */
    public function storeStandard(Request $request): Response
    {
        $data = $request->body();

        $errors = [];
        if (empty($data['code'])) $errors['code'] = 'Standard code is required.';
        if (empty($data['name'])) $errors['name'] = 'Standard name is required.';
        if (empty($data['governing_body'])) $errors['governing_body'] = 'Governing body is required.';

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Validation failed.');
        }

        $id = $this->repo->createStandard($data);

        ActivityLogger::log('standard_created', 'assurance_standard', $id, ['code' => $data['code']]);

        return Response::jsonSuccess(['id' => $id, 'message' => 'Standard created successfully.'], 201);
    }

    /**
     * List all methodologies with filtering.
     */
    public function indexMethodologies(Request $request): Response
    {
        $filters = [
            'standard_id'    => $request->query('standard_id'),
            'sectoral_scope' => $request->query('sectoral_scope'),
            'status'         => $request->query('status'),
            'search'         => $request->query('search'),
        ];

        $items = $this->repo->getAllMethodologies($filters);
        return Response::jsonSuccess(['items' => $items, 'total' => count($items)]);
    }

    /**
     * Get single methodology.
     */
    public function showMethodology(Request $request): Response
    {
        $id = (int)$request->param('id');
        $item = $this->repo->getMethodologyById($id);

        if (!$item) {
            throw new NotFoundException("Methodology with ID {$id} not found.");
        }

        return Response::jsonSuccess($item);
    }

    /**
     * Create new methodology.
     */
    public function storeMethodology(Request $request): Response
    {
        $data = $request->body();

        $errors = [];
        if (empty($data['standard_id'])) $errors['standard_id'] = 'Standard association is required.';
        if (empty($data['code'])) $errors['code'] = 'Methodology code is required.';
        if (empty($data['title'])) $errors['title'] = 'Methodology title is required.';
        if (empty($data['sectoral_scope'])) $errors['sectoral_scope'] = 'Sectoral scope is required.';

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Validation failed.');
        }

        $id = $this->repo->createMethodology($data);

        ActivityLogger::log('methodology_created', 'assurance_methodology', $id, ['code' => $data['code']]);

        return Response::jsonSuccess(['id' => $id, 'message' => 'Methodology registered successfully.'], 201);
    }
}
