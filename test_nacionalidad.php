<?php
// test_nacionalidad.php - CON EL NOMBRE CORRECTO

error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h2>🔍 Verificando nacionalidades en la BD</h2>";

require_once 'config/settings.php';
require_once 'models/DBConnectionModel.php';

$db = new DBConnectionModel();
if (!$db->createConnection()) {
    die("❌ Error de conexión: " . $db->getErrorMessage());
}

echo "✅ Conexión exitosa<br><br>";

$conn = $db->getConnection();

// ==========================================
// 1. VERIFICAR TABLA cat_paises_gentilisio
// ==========================================
echo "<h3>📋 Verificando tabla 'cat_paises_gentilisio':</h3>";

// Verificar si la tabla existe
$sql = "SELECT COUNT(*) as existe FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'cat_paises_gentilisio'";
$stmt = sqlsrv_query($conn, $sql);

if ($stmt === false) {
    echo "❌ Error al verificar tabla: " . print_r(sqlsrv_errors(), true) . "<br>";
} else {
    $row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    $existe = $row['existe'] ?? 0;
    sqlsrv_free_stmt($stmt);
    
    if ($existe == 0) {
        echo "❌ La tabla 'cat_paises_gentilisio' NO existe en la base de datos.<br>";
    } else {
        echo "✅ La tabla 'cat_paises_gentilisio' EXISTE<br><br>";
        
        // ==========================================
        // 2. MOSTRAR DATOS DE LA TABLA
        // ==========================================
        echo "<h3>📋 Datos de cat_paises_gentilisio:</h3>";
        
        // Mostrar datos
        $sql = "SELECT * FROM cat_paises_gentilisio ORDER BY ID";
        $stmt = sqlsrv_query($conn, $sql);
        
        if ($stmt === false) {
            echo "❌ Error al consultar datos: " . print_r(sqlsrv_errors(), true) . "<br>";
        } else {
            echo "<table border='1'>";
            echo "<tr><th>ID</th><th>NombrePaís</th><th>Gentilicio</th><th>pais_id</th><th>nacionalidad_id</th></tr>";
            
            $contador = 0;
            $mexicoEncontrado = false;
            
            while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
                $contador++;
                $id = $row['ID'] ?? 'N/A';
                $nombre = $row['NombrePais'] ?? 'N/A';
                $gentilicio = $row['Gentilicio'] ?? 'N/A';
                
                $esMexico = (stripos($nombre, 'MEXICO') !== false || stripos($nombre, 'MÉXICO') !== false);
                if ($esMexico) $mexicoEncontrado = true;
                
                $filaClass = $esMexico ? "style='background-color: #ffff99; font-weight: bold;'" : "";
                
                echo "<tr $filaClass>";
                echo "<td>" . $id . ($esMexico ? " ⭐" : "") . "</td>";
                echo "<td>" . $nombre . "</td>";
                echo "<td>" . $gentilicio . "</td>";
                echo "<td>" . ($row['pais_id'] ?? 'N/A') . "</td>";
                echo "<td>" . ($row['nacionalidad_id'] ?? 'N/A') . "</td>";
                echo "</tr>";
            }
            echo "</table>";
            echo "<br>Total de registros: <strong>$contador</strong><br>";
            
            if (!$mexicoEncontrado) {
                echo "<br><strong style='color: red;'>⚠️ MÉXICO NO ENCONTRADO EN LA TABLA</strong><br>";
                echo "💡 Debes insertar México con ID 120:<br>";
                echo "<pre style='background: #f0f0f0; padding: 10px;'>";
                echo "INSERT INTO cat_paises_gentilisio (ID, NombrePais, Gentilicio, pais_id, nacionalidad_id)\n";
                echo "VALUES (120, 'México', 'mexicano', 76);";
                echo "</pre>";
            } else {
                echo "<br><strong style='color: green;'>✅ México ENCONTRADO en la tabla</strong>";
            }
            
            sqlsrv_free_stmt($stmt);
        }
    }
}

$db->closeConnection();
?>