<?php
// ============================================================
// models/SQLQueries/CatalogosQueries.php
// ============================================================

require_once __DIR__ . '/DatabaseQueries.php';

class CatalogosQueries extends DatabaseQueries
{
    /**
     * Obtiene todos los países de la tabla cat_paises_gentilisio
     * Ordenados por nombre
     */
    public function obtenerPaises(): array
    {
        $sql = "SELECT 
                    ID as id,
                    NombrePais as nombre,
                    Gentilicio as gentilicio,
                    pais_id,
                    nacionalidad_id
                FROM cat_paises_gentilisio
                WHERE ID != 199  -- Excluir DESCONOCIDO
                ORDER BY NombrePais";
        
        $stmt = $this->executeQuery($sql);
        if ($stmt === false) {
            return [];
        }
        
        $resultados = [];
        while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
            $resultados[] = $row;
        }
        
        sqlsrv_free_stmt($stmt);
        return $resultados;
    }

    /**
     * Obtiene nacionalidades extranjeras (excluyendo México)
     * Usa la tabla sga_cat_nacionalidad
     */
    public function obtenerNacionalidadesExtranjeras(): array
    {
        $sql = "SELECT 
                    id,
                    clave,
                    nacionalidad,
                    estado
                FROM sga_cat_nacionalidad
                WHERE id != 76  -- Excluir MEXICANO (ID 76)
                AND estado = 1
                ORDER BY nacionalidad";
        
        $stmt = $this->executeQuery($sql);
        if ($stmt === false) {
            return [];
        }
        
        $resultados = [];
        while ($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
            $resultados[] = [
                'id' => $row['id'],
                'nombre' => $row['nacionalidad']
            ];
        }
        
        sqlsrv_free_stmt($stmt);
        return $resultados;
    }

    /**
     * Obtiene un país por su ID
     */
    public function obtenerPaisPorId(int $id): ?array
    {
        $sql = "SELECT 
                    ID as id,
                    NombrePais as nombre,
                    Gentilicio as gentilicio
                FROM cat_paises_gentilisio
                WHERE ID = ?";
        
        $stmt = $this->executeQuery($sql, [$id]);
        if ($stmt === false) {
            return null;
        }
        
        $row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
        sqlsrv_free_stmt($stmt);
        
        return $row ?: null;
    }

    /**
     * Obtiene una nacionalidad por su ID
     */
    public function obtenerNacionalidadPorId(int $id): ?array
    {
        $sql = "SELECT 
                    id,
                    nacionalidad
                FROM sga_cat_nacionalidad
                WHERE id = ?";
        
        $stmt = $this->executeQuery($sql, [$id]);
        if ($stmt === false) {
            return null;
        }
        
        $row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
        sqlsrv_free_stmt($stmt);
        
        return $row ?: null;
    }
}
?>