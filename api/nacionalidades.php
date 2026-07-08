<?php
// api/nacionalidades.php - Versión simple

error_reporting(0);
ini_set('display_errors', 0);

header('Content-Type: application/json; charset=utf-8');

$respuesta = ['success' => false, 'data' => [], 'error' => ''];

try {
    $server = 'DESKTOP-I7L34OR\PAMEUWU';
    $username = 'pame';
    $password = '12345';
    $database = 'pRegistro';
    
    $connectionOptions = [
        "Database" => $database,
        "CharacterSet" => "UTF-8",
        "Uid" => $username,
        "PWD" => $password
    ];
    
    $conn = sqlsrv_connect($server, $connectionOptions);
    
    if (!$conn) {
        throw new Exception('Error de conexión');
    }
    
    // Excluir México (ID 120)
    $query = "SELECT ID, Gentilicio, NombrePais 
              FROM cat_paises_gentilisio 
              WHERE ID != 120 
              AND ID != 199 
              AND Gentilicio IS NOT NULL 
              AND Gentilicio != '' 
              ORDER BY Gentilicio";
    $stmt = sqlsrv_query($conn, $query);
    
    if (!$stmt) {
        throw new Exception('Error en consulta');
    }
    
    $nacionalidades = [];
    while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $nacionalidades[] = [
            'id' => (int)$row['ID'],
            'nombre' => strtoupper(trim($row['Gentilicio'])),
            'pais' => strtoupper(trim($row['NombrePais']))
        ];
    }
    
    sqlsrv_free_stmt($stmt);
    sqlsrv_close($conn);
    
    $respuesta['success'] = true;
    $respuesta['data'] = $nacionalidades;
    
} catch (Exception $e) {
    $respuesta['error'] = $e->getMessage();
}

echo json_encode($respuesta, JSON_UNESCAPED_UNICODE);
?>