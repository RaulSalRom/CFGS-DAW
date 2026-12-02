<?php
error_reporting(E_ALL);
session_start();
require_once 'includes/datos.php';
require_once 'includes/funciones.php';

// TODO (UT4): Verificar sesión activa Y comprobar que $_SESSION['usuario']['rol'] === 'admin'.
// Si es 'cliente', redirigir a catalogo.php
if (!isset($_SESSION['usuario'])) {
    header('Location: index.php?redirigido=true');
    exit;
}
if ($_SESSION['usuario']['rol'] !== 'admin') {
    header('Location: catalogo.php');
    exit;
}

$mensaje = '';
$error_msg = '';

// TODO (UT3/UT4): Procesar formulario POST para actualizar el stock de un producto en $_SESSION['catalogo']
// Validar con filter_input y lanzar/capturar excepción si el stock es negativo.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $idProducto = filter_input(INPUT_POST, 'id_producto', FILTER_SANITIZE_SPECIAL_CHARS);
    $nuevoStock = filter_input(INPUT_POST, 'nuevo_stock', FILTER_VALIDATE_INT);

    try {
        if (!$idProducto || !isset($_SESSION['catalogo'][$idProducto])) {
            throw new Exception("Producto no encontrado.");
        }
        if ($nuevoStock === false || $nuevoStock === null || $nuevoStock < 0) {
            throw new Exception("El stock debe ser un número entero igual o mayor que 0.");
        }
        $_SESSION['catalogo'][$idProducto]['stock'] = $nuevoStock;
        $mensaje = "Stock de '" . htmlspecialchars($_SESSION['catalogo'][$idProducto]['nombre']) . "' actualizado a {$nuevoStock} uds.";
    } catch (Exception $e) {
        $error_msg = $e->getMessage();
    } finally {
        // Bloque finally ejecutado tras actualizar stock
    }
}

require_once 'includes/cabecera.php';
?>
<div class="contenedor">
    <h1>Panel de Administración - Gestión de Stock</h1>

    <?php if ($mensaje): ?><div class="alerta alerta-ok"><?php echo $mensaje; ?></div><?php endif; ?>
    <?php if ($error_msg): ?><div class="alerta alerta-error"><?php echo $error_msg; ?></div><?php endif; ?>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Stock Actual</th>
                <th>Actualizar Stock</th>
            </tr>
        </thead>
        <tbody>
            <?php
            // TODO (UT3): Recorrer $_SESSION['catalogo'] y mostrar formulario por fila para modificar el stock
            foreach ($_SESSION['catalogo'] as $id => $prod):
            ?>
            <tr>
                <td><?php echo htmlspecialchars($id); ?></td>
                <td><?php echo htmlspecialchars($prod['nombre']); ?></td>
                <td><?php echo htmlspecialchars($prod['categoria']); ?></td>
                <td><strong><?php echo (int)$prod['stock']; ?></strong></td>
                <td>
                    <form method="POST" action="admin.php" style="display:flex; gap:0.5rem; align-items:center;">
                        <input type="hidden" name="id_producto" value="<?php echo htmlspecialchars($id); ?>">
                        <input type="number" name="nuevo_stock" value="<?php echo (int)$prod['stock']; ?>" min="0" style="width:90px; margin:0;">
                        <button type="submit" class="btn btn-primary">Actualizar</button>
                    </form>
                </td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>
</body>
</html>