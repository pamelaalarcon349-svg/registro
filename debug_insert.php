<?php
// debug_insert.php - Archivo para depurar el INSERT

require_once 'config/settings.php';
require_once 'models/DBConnectionModel.php';
require_once 'models/SQLQueries/DatabaseQueries.php';
require_once 'models/SQLQueries/AspiranteQueries.php';

$db = new DBConnectionModel();
if (!$db->createConnection()) {
    die("Error de conexión: " . $db->getErrorMessage());
}

$conn = $db->getConnection();

// Datos de prueba
$datosPrueba = [
    'nacionalidad' => 'Mexicana',
    'curp' => 'GODE900101HDFRRL09',
    'nombre' => 'JUAN',
    'primerApellido' => 'PEREZ',
    'segundoApellido' => 'GOMEZ',
    'sexo' => 'HOMBRE',
    'fechaNacimiento' => '01/01/1990',
    'lugarNacimiento' => 'CDMX',
    'contacto' => [
        'lada' => '+52',
        'telFijo' => '5555555555',
        'ext' => '123',
        'telMovil' => '5555555555',
        'email' => 'juan@test.com'
    ],
    'domicilio' => [
        'cp' => '12345',
        'estado' => 'CDMX',
        'municipio' => 'CDMX',
        'localidad' => 'CDMX',
        'colonia' => 'CENTRO',
        'tipoCalle' => 'CALLE',
        'calle' => 'PRINCIPAL',
        'numExt' => '123',
        'numInt' => 'A',
        'pais' => '1'
    ],
    'contactoEmergencia' => [
        'nombre' => 'MARIA',
        'primerApellido' => 'LOPEZ',
        'segundoApellido' => 'GARCIA',
        'lada' => '+52',
        'telFijo' => '5555555555',
        'ext' => '456',
        'telMovil' => '5555555555',
        'parentesco' => 'MADRE'
    ],
    'datosAcademicos' => [
        'posgrado' => 'Maestría',
        'anioIngreso' => '2026',
        'periodo' => 'Agosto - Diciembre'
    ],
    'estudiosPrevios' => [
        'institucion' => 'UNAM',
        'gradoAcademico' => 'LICENCIATURA',
        'anioGrado' => '2015',
        'promedio' => '8.5',
        'tipoTitulacion' => 'TESIS'
    ],
    'dominioIngles' => [
        'expresionEscrita' => 'intermedio',
        'expresionOral' => 'intermedio',
        'comprensionLectora' => 'avanzado',
        'comprensionAuditiva' => 'intermedio'
    ],
    'experienciaLaboral' => [],
    'publicaciones' => [],
    'motivacion' => [
        'razon' => 'ME GUSTA LA CIENCIA',
        'medio' => 'Página de internet'
    ]
];

$aspiranteQueries = new AspiranteQueries($conn);
$resultado = $aspiranteQueries->guardarAspirante($datosPrueba);

if ($resultado) {
    $id = $aspiranteQueries->obtenerUltimoId();
    echo "✅ Registro insertado con ID: " . $id;
} else {
    echo "❌ Error al insertar: " . $aspiranteQueries->getLastError();
}

$db->closeConnection();
?>