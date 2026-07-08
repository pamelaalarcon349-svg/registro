<?php
// api/paises.php

ini_set('display_errors', 0);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$respuesta = [];

try {
    $rutaSettings = __DIR__ . '/../config/settings.php';
    if (!file_exists($rutaSettings)) {
        throw new Exception('No se encuentra settings.php');
    }
    require_once $rutaSettings;

    $rutaDB = __DIR__ . '/../models/DBConnectionModel.php';
    if (!file_exists($rutaDB)) {
        throw new Exception('No se encuentra DBConnectionModel.php');
    }
    require_once $rutaDB;

    $db = new DBConnectionModel();
    if (!$db->createConnection()) {
        throw new Exception('Error de conexión: ' . $db->getErrorMessage());
    }

    $conn = $db->getConnection();
    
    // 🔥 ORDENAR POR ID PARA MANTENER CONSISTENCIA
    $query = "SELECT ID, NombrePais, Gentilicio FROM cat_paises_gentilisio WHERE ID != 199 ORDER BY ID";
    $stmt = sqlsrv_query($conn, $query);

    if ($stmt === false) {
        throw new Exception('Error en consulta: ' . print_r(sqlsrv_errors(), true));
    }

    $paises = [];
    while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $paises[] = [
            'id' => (int)$row['ID'],        // ← ID REAL
            'nombre' => trim($row['NombrePais']),
            'gentilicio' => trim($row['Gentilicio'])
        ];
    }

    sqlsrv_free_stmt($stmt);
    $db->closeConnection();

    $respuesta = [
        'success' => true,
        'data' => $paises
    ];

} catch (Exception $e) {
    $respuesta = [
        'success' => false,
        'error' => $e->getMessage()
    ];
}

echo json_encode($respuesta, JSON_UNESCAPED_UNICODE);
?>