-- ================================================================
-- DATOS DE EJEMPLO PARA HOTEL & RESTAURANT - 5 registros por tabla
-- ================================================================

USE hotel_rest;

-- ========================================================
-- ROLES (5 registros)
-- ========================================================
INSERT INTO ROLES (NOMBRE_ROL, PERMISOS) VALUES
('Administrador', 'CREATE,READ,UPDATE,DELETE,MANAGE_USERS,MANAGE_ROOMS,MANAGE_MENU,FINANCIAL_REPORTS'),
('Recepcionista', 'READ,UPDATE,MANAGE_RESERVATIONS,CHECK_IN,CHECK_OUT'),
('Mesero', 'READ,CREATE_ORDERS,UPDATE_ORDERS,VIEW_MENU'),
('Chef', 'READ,UPDATE,MANAGE_MENU,VIEW_INVENTORY'),
('Cliente', 'READ,CREATE_RESERVATION,VIEW_MENU,VIEW_PROFILE');

-- ========================================================
-- PUESTO (5 registros)
-- ========================================================
INSERT INTO PUESTO (NOMBRE_PUESTO, DESCRIPCION, ROL_ID) VALUES
('Gerente General', 'Responsable de la gestión completa del hotel y restaurante', 1),
('Recepcionista Principal', 'Atención al cliente y gestión de reservaciones', 2),
('Mesero Senior', 'Servicio de restaurante y atención a comensales', 3),
('Chef Ejecutivo', 'Responsable de cocina y gestión de menú', 4),
('Recepcionista Nocturno', 'Atención nocturna y check-in tardío', 2);

-- ========================================================
-- USUARIO (5 registros)
-- ========================================================
INSERT INTO USUARIO (NOMBRE, APELLIDO, EMAIL, CONTRASENA_HASH, ESTADO, PUESTO_ID) VALUES
('Carlos', 'Rodriguez', 'carlos.rodriguez@hotel.com', '$2b$10$K9kzQJ5zYgQ8jF5pYxF2.uX5yK5zY3Q5j5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y', 'Activo', 1),
('Maria', 'Gonzalez', 'maria.gonzalez@hotel.com', '$2b$10$L9lzRK6zZhR9kG6qZyG3.vY6yL6zA4R6k6Z6Z6Z6Z6Z6Z6Z6Z6Z6Z', 'Activo', 2),
('Juan', 'Perez', 'juan.perez@hotel.com', '$2b$10$M9mzSL7z0iS0lH7r0zH4.wZ7yM7z0B5S7l7A7A7A7A7A7A7A7A7A7', 'Activo', 3),
('Ana', 'Martinez', 'ana.martinez@hotel.com', '$2b$10$N9nzTM8z1jT1mI8s1AI5.xA8yN8z1C6T8m8B8B8B8B8B8B8B8B8B8', 'Activo', 4),
('Luis', 'Lopez', 'luis.lopez@hotel.com', '$2b$10$O9ozUN9z2kU2nJ9t2BJ6.yB9yO9z2D7U9n9C9C9C9C9C9C9C9C9C9', 'Activo', 5);

-- ========================================================
-- CLIENTE (5 registros)
-- ========================================================
INSERT INTO CLIENTE (NOMBRE, APELLIDO, EMAIL, TELEFONO, NOTAS) VALUES
('Roberto', 'Silva', 'roberto.silva@email.com', '+52-555-0001', 'Cliente frecuente, prefiere habitaciones con vista al mar'),
('Elena', 'Morales', 'elena.morales@email.com', '+52-555-0002', 'Alérgica a mariscos, vegetariana'),
('Diego', 'Ramirez', 'diego.ramirez@email.com', '+52-555-0003', 'Viaja por negocios, requiere desayuno temprano'),
('Carmen', 'Torres', 'carmen.torres@email.com', '+52-555-0004', 'Celebra aniversario, solicita decoración especial'),
('Miguel', 'Herrera', 'miguel.herrera@email.com', '+52-555-0005', 'Cliente VIP, requiere servicio de concierge');

-- ========================================================
-- TIPO_HABITACION (5 registros)
-- ========================================================
INSERT INTO TIPO_HABITACION (NOMBRE, DESCRIPCION, CAPACIDAD_MAX) VALUES
('Básica', 'Habitación estándar con amenidades básicas, ideal para estancias cortas', 2),
('VIP', 'Habitación premium con jacuzzi, minibar y vista panorámica', 3),
('Premium', 'Suite ejecutiva con sala de estar y servicios exclusivos', 4),
('Familiar', 'Habitación amplia diseñada para familias con niños', 6),
('Presidencial', 'Suite de lujo con servicios de mayordomía y amenidades exclusivas', 8);

-- ========================================================
-- HABITACION (5 registros)
-- ========================================================
INSERT INTO HABITACION (NUMERO, ESTADO, UBICACION, TIPO_HABITACION_ID) VALUES
('101', 'Disponible', 'Primer piso - Vista jardín', 1),
('201', 'Ocupada', 'Segundo piso - Vista mar', 2),
('301', 'Disponible', 'Tercer piso - Vista panorámica', 3),
('102', 'Limpieza', 'Primer piso - Vista jardín', 4),
('401', 'Disponible', 'Cuarto piso - Penthouse', 5);

-- ========================================================
-- TARIFA (5 registros)
-- ========================================================
INSERT INTO TARIFA (NOMBRE, PRECIO_NOCHE, FECHA_INICIO, FECHA_FIN, TIPO_HABITACION_ID) VALUES
('Tarifa Básica Temporada Alta', 1200.00, '2024-12-01', '2024-03-31', 1),
('Tarifa VIP Estándar', 2500.00, '2024-01-01', '2024-12-31', 2),
('Tarifa Premium Ejecutiva', 3500.00, '2024-01-01', '2024-12-31', 3),
('Tarifa Familiar Verano', 2800.00, '2024-06-01', '2024-08-31', 4),
('Tarifa Presidencial Especial', 8500.00, '2024-01-01', '2024-12-31', 5);

-- ========================================================
-- MENU_PRODUCTO (5 registros)
-- ========================================================
INSERT INTO MENU_PRODUCTO (NOMBRE, DESCRIPCION, PRECIO_VENTA, CATEGORIA, DISPONIBLE) VALUES
('Ceviche de Camarón', 'Camarones frescos marinados en limón con cebolla morada y cilantro', 285.00, 'Entrada', 1),
('Filete de Pescado a la Plancha', 'Pescado fresco del día con vegetales salteados y salsa de mango', 420.00, 'Plato Principal', 1),
('Tacos de Cochinita Pibil', 'Tres tacos de cochinita pibil tradicional yucateca con cebolla encurtida', 180.00, 'Plato Principal', 1),
('Flan de Coco', 'Postre tradicional con leche de coco y caramelo de piloncillo', 95.00, 'Postre', 1),
('Agua de Horchata', 'Bebida refrescante de arroz con canela y leche condensada', 45.00, 'Bebida', 1);

-- ========================================================
-- INVENTARIO (5 registros)
-- ========================================================
INSERT INTO INVENTARIO (NOMBRE, DESCRIPCION, STOCK, UNIDAD_MEDIDA, STOCK_MINIMO) VALUES
('Camarón Fresco', 'Camarones medianos para preparaciones de mariscos', 15.5000, 'Kg', 5.0000),
('Filete de Pescado', 'Filetes frescos de pescado blanco del día', 12.2000, 'Kg', 3.0000),
('Carne de Cerdo', 'Carne de cerdo para cochinita pibil y otros platillos', 25.7500, 'Kg', 8.0000),
('Leche de Coco', 'Leche de coco natural para postres y bebidas', 48.0000, 'Litros', 12.0000),
('Arroz Blanco', 'Arroz de grano largo para guarniciones y horchata', 50.0000, 'Kg', 15.0000);

-- ========================================================
-- RECETA (5 registros)
-- ========================================================
INSERT INTO RECETA (MENU_PRODUCTO_ID, INVENTARIO_ID, CANTIDAD_REQUERIDA) VALUES
(1, 1, 0.2500), -- Ceviche necesita 250g de camarón
(2, 2, 0.3000), -- Filete necesita 300g de pescado
(3, 3, 0.1500), -- Tacos necesitan 150g de cerdo
(4, 4, 0.1000), -- Flan necesita 100ml de leche de coco
(5, 5, 0.0500); -- Horchata necesita 50g de arroz

-- ========================================================
-- RESERVACION (5 registros)
-- ========================================================
INSERT INTO RESERVACION (FECHA_ENTRADA, FECHA_SALIDA, NUM_HUESPEDES, PRECIO_ACORDADO, ESTADO, CLIENTE_ID, HABITACION_ID, USUARIO_ID) VALUES
('2024-12-15 15:00:00', '2024-12-18 12:00:00', 2, 3600.00, 'Confirmada', 1, 1, 2),
('2024-12-10 14:00:00', '2024-12-12 11:00:00', 3, 5000.00, 'CheckIn', 2, 2, 2),
('2024-12-20 16:00:00', '2024-12-25 12:00:00', 4, 17500.00, 'Confirmada', 3, 3, 1),
('2024-12-08 15:00:00', '2024-12-10 11:00:00', 5, 5600.00, 'CheckOut', 4, 4, 5),
('2024-12-25 18:00:00', '2024-12-30 12:00:00', 2, 42500.00, 'Confirmada', 5, 5, 1);

-- ========================================================
-- COMANDA (5 registros)
-- ========================================================
INSERT INTO COMANDA (MESA_NUMERO, ESTADO, USUARIO_ID) VALUES
(1, 'Abierta', 3),
(5, 'Cerrada', 3),
(3, 'Facturada', 3),
(8, 'Abierta', 3),
(12, 'Cerrada', 3);

-- ========================================================
-- COMANDA_ITEM (5 registros)
-- ========================================================
INSERT INTO COMANDA_ITEM (COMANDA_ID, MENU_PRODUCTO_ID, CANTIDAD, PRECIO_UNITARIO, NOTAS) VALUES
(1, 1, 2, 285.00, 'Extra picante'),
(1, 5, 2, 45.00, 'Sin hielo'),
(2, 2, 1, 420.00, 'Término medio'),
(3, 3, 3, 180.00, 'Sin cebolla'),
(4, 4, 2, 95.00, 'Con crema extra');

-- ========================================================
-- PROVEEDOR (5 registros)
-- ========================================================
INSERT INTO PROVEEDOR (NOMBRE, RFC, CONTACTO, TELEFONO, EMAIL) VALUES
('Mariscos del Pacífico SA', 'MDP240101ABC', 'Jorge Medina', '+52-555-1001', 'ventas@mariscospacifico.com'),
('Carnes Premium del Sureste', 'CPS240102DEF', 'Patricia Vega', '+52-555-1002', 'contacto@carnespremium.com'),
('Lácteos y Derivados del Valle', 'LDV240103GHI', 'Roberto Campos', '+52-555-1003', 'pedidos@lacteosvalley.com'),
('Granos y Cereales Naturales', 'GCN240104JKL', 'Sandra Ruiz', '+52-555-1004', 'info@granosnaturales.com'),
('Frutas y Verduras Orgánicas', 'FVO240105MNO', 'Carlos Mendoza', '+52-555-1005', 'organicos@frutasyverduras.com');

-- ========================================================
-- COMPRA (5 registros)
-- ========================================================
INSERT INTO COMPRA (FOLIO, FECHA_RECEPCION, TOTAL, ESTADO, PROVEEDOR_ID) VALUES
('COMP-2024-001', '2024-11-01 10:30:00', 3850.00, 'Recibida', 1),
('COMP-2024-002', '2024-11-02 14:15:00', 5200.00, 'Recibida', 2),
('COMP-2024-003', NULL, 2100.00, 'Solicitada', 3),
('COMP-2024-004', '2024-11-03 09:45:00', 1500.00, 'Recibida', 4),
('COMP-2024-005', NULL, 2800.00, 'Solicitada', 5);

-- ========================================================
-- COMPRA_ITEM (5 registros)
-- ========================================================
INSERT INTO COMPRA_ITEM (COMPRA_ID, INVENTARIO_ID, CANTIDAD, COSTO_UNITARIO) VALUES
(1, 1, 20.0000, 180.0000), -- 20kg camarón a $180/kg
(2, 3, 30.0000, 150.0000), -- 30kg cerdo a $150/kg
(3, 4, 50.0000, 42.0000),  -- 50L leche coco a $42/L
(4, 5, 100.0000, 15.0000), -- 100kg arroz a $15/kg
(1, 2, 15.0000, 190.0000); -- 15kg pescado a $190/kg

-- ========================================================
-- FACTURA (5 registros)
-- ========================================================
INSERT INTO FACTURA (FOLIO, SUBTOTAL, IMPUESTOS, TOTAL, ESTADO, CLIENTE_ID) VALUES
('FAC-2024-001', 950.00, 152.00, 1102.00, 'Pagada', 1),
('FAC-2024-002', 420.00, 67.20, 487.20, 'Pagada', 2),
('FAC-2024-003', 540.00, 86.40, 626.40, 'Pendiente', 3),
('FAC-2024-004', 190.00, 30.40, 220.40, 'Pagada', 4),
('FAC-2024-005', 285.00, 45.60, 330.60, 'Parcial', 5);

-- ========================================================
-- FACTURA_ITEM (5 registros)
-- ========================================================
INSERT INTO FACTURA_ITEM (FACTURA_ID, DESCRIPCION, CANTIDAD, PRECIO_UNITARIO, SUBTOTAL) VALUES
(1, 'Ceviche de Camarón', 2, 285.00, 570.00),
(1, 'Flan de Coco', 4, 95.00, 380.00),
(2, 'Filete de Pescado a la Plancha', 1, 420.00, 420.00),
(3, 'Tacos de Cochinita Pibil', 3, 180.00, 540.00),
(4, 'Agua de Horchata', 2, 45.00, 90.00);

-- ========================================================
-- PAGO (5 registros)
-- ========================================================
INSERT INTO PAGO (FACTURA_ID, MONTO, METODO_PAGO, REFERENCIA) VALUES
(1, 1102.00, 'Tarjeta', 'TXN-001-2024-4567'),
(2, 487.20, 'Efectivo', 'CASH-002-2024'),
(4, 220.40, 'Transferencia', 'TRANS-004-2024-ABC123'),
(5, 200.00, 'Tarjeta', 'TXN-005-2024-7890'),
(1, 0.00, 'Efectivo', 'PROPINA-001-100');