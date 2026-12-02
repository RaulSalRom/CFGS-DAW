<?php
error_reporting(E_ALL);
session_start();
require_once 'includes/datos.php';
require_once 'includes/funciones.php';

// TODO (UT4): Verificar sesión activa
if (!isset($_SESSION['usuario'])) {
    header('Location: index.php?redirigido=true');
    exit;
}

$alerta = '';
$tipo_alerta = 'alerta-ok';

// TODO (UT3/UT4): Procesar acciones POST:
// 1. Vaciar carrito o eliminar línea
// 2. Confirmar pedido:
//    - Validar token CSRF recibido por POST frente a $_SESSION['token'].
//    - Si no existe o no coincide, mostrar error de seguridad ("Token CSRF inválido o ausente").
//    - Si coincide, descontar el stock en $_SESSION['catalogo'], vaciar $_SESSION['carrito'] y confirmar pedido.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $accion = filter_input(INPUT_POST, 'accion');

    if ($accion === 'vaciar') {
        $_SESSION['carrito'] = [];
        $alerta = 'Carrito vaciado correctamente.';
        $tipo_alerta = 'alerta-ok';
    } elseif ($accion === 'eliminar') {
        $idProd = filter_input(INPUT_POST, 'id_producto', FILTER_SANITIZE_SPECIAL_CHARS);
        if ($idProd && isset($_SESSION['carrito'][$idProd])) {
            unset($_SESSION['carrito'][$idProd]);
            $alerta = 'Producto eliminado del carrito.';
            $tipo_alerta = 'alerta-ok';
        }
    } elseif ($accion === 'confirmar') {
        $tokenRecibido = filter_input(INPUT_POST, 'token');
        if (!$tokenRecibido || !isset($_SESSION['token']) || !hash_equals($_SESSION['token'], $tokenRecibido)) {
            $alerta = 'Token CSRF inválido o ausente.';
            $tipo_alerta = 'alerta-error';
        } elseif (empty($_SESSION['carrito'])) {
            $alerta = 'El carrito está vacío.';
            $tipo_alerta = 'alerta-error';
        } else {
            try {
                foreach ($_SESSION['carrito'] as $id => $cantidad) {
                    if (!isset($_SESSION['catalogo'][$id]) || $_SESSION['catalogo'][$id]['stock'] < $cantidad) {
                        throw new Exception('Stock insuficiente para completar el pedido.');
                    }
                }
                foreach ($_SESSION['carrito'] as $id => $cantidad) {
                    $_SESSION['catalogo'][$id]['stock'] -= $cantidad;
                }
                $_SESSION['carrito'] = [];
                $alerta = 'Pedido confirmado y pagado correctamente.';
                $tipo_alerta = 'alerta-ok';
            } catch (Exception $e) {
                $alerta = $e->getMessage();
                $tipo_alerta = 'alerta-error';
            }
        }
    }
}

require_once 'includes/cabecera.php';
?>
<div class="contenedor">
    <h1>Resumen del Carrito</h1>

    <?php if ($alerta): ?>
        <div class="alerta <?php echo $tipo_alerta; ?>"><?php echo $alerta; ?></div>
    <?php endif; ?>

    <table>
        <thead>
            <tr>
                <th>Producto</th>
                <th>Precio Unit. (IVA)</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
            <?php
            // TODO (UT3): Recorrer $_SESSION['carrito'] y mostrar las filas de productos.
            // Si está vacío, mostrar una fila indicando que no hay productos.
            if (empty($_SESSION['carrito'])):
            ?>
                <tr>
                    <td colspan="4">No hay productos en el carrito.</td>
                </tr>
            <?php
            else:
                foreach ($_SESSION['carrito'] as $id => $cantidad):
                    if (!isset($_SESSION['catalogo'][$id])) continue;
                    $prod = $_SESSION['catalogo'][$id];
                    $precioIVA = calcularPrecioConIVA($prod['precio']);
                    $subtotal = $precioIVA * $cantidad;
            ?>
                <tr>
                    <td><?php echo htmlspecialchars($prod['nombre']); ?></td>
                    <td><?php echo number_format($precioIVA, 2); ?> €</td>
                    <td>
                        <?php echo (int)$cantidad; ?>
                        <form method="POST" action="carrito.php" style="display:inline; margin-left:0.5rem;">
                            <input type="hidden" name="accion" value="eliminar">
                            <input type="hidden" name="id_producto" value="<?php echo htmlspecialchars($id); ?>">
                            <button type="submit" class="btn btn-danger" style="padding:0.2rem 0.5rem; font-size:0.8rem;">Eliminar</button>
                        </form>
                    </td>
                    <td><?php echo number_format($subtotal, 2); ?> €</td>
                </tr>
            <?php
                endforeach;
            endif;
            ?>
        </tbody>
    </table>

    <!-- TODO (UT3): Mostrar el total calculado usando procesarTotalCarrito() -->
    <?php
    $totalPedido = procesarTotalCarrito($_SESSION['carrito'], $_SESSION['catalogo'], function($total) {
        return $total;
    });
    ?>
    <h3>Total Pedido: <?php echo number_format($totalPedido, 2); ?> €</h3>

    <!-- Formulario protegido con Token CSRF (UT4) -->
    <div style="display:flex; gap:1rem; margin-top: 1.5rem;">
        <form method="POST" action="carrito.php">
            <input type="hidden" name="accion" value="confirmar">
            <!-- TODO (UT4): Inyectar aquí el campo hidden 'token' con el valor de $_SESSION['token'] -->
            <input type="hidden" name="token" value="<?php echo htmlspecialchars($_SESSION['token'] ?? ''); ?>">
            <button type="submit" class="btn btn-primary">Confirmar y Pagar Pedido</button>
        </form>

        <form method="POST" action="carrito.php">
            <input type="hidden" name="accion" value="vaciar">
            <button type="submit" class="btn btn-danger">Vaciar Carrito</button>
        </form>
    </div>
</div>
</body>
</html>