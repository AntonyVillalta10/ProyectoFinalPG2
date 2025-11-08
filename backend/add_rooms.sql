-- Agregar más habitaciones a la base de datos
USE hotel_restaurant;

-- Primero verificar cuántas habitaciones hay
SELECT COUNT(*) as total_habitaciones FROM HABITACION;

-- Agregar habitaciones de diferentes tipos
INSERT INTO HABITACION (NUMERO, ESTADO, UBICACION, TIPO_HABITACION_ID) VALUES
('102', 'Disponible', 'Primer Piso - Lado Este', 1),
('103', 'Disponible', 'Primer Piso - Lado Oeste', 2),
('201', 'Disponible', 'Segundo Piso - Vista al Mar', 2),
('202', 'Ocupada', 'Segundo Piso - Vista al Jardín', 1),
('203', 'Disponible', 'Segundo Piso - Vista al Mar', 3),
('301', 'Disponible', 'Tercer Piso - Suite Presidencial', 3),
('302', 'Mantenimiento', 'Tercer Piso - Suite Familiar', 2),
('303', 'Disponible', 'Tercer Piso - Suite Ejecutiva', 3);

-- Verificar las habitaciones agregadas
SELECT h.HABITACION_ID, h.NUMERO, h.ESTADO, h.UBICACION, th.NOMBRE as TIPO, th.CAPACIDAD_MAX, th.DESCRIPCION
FROM HABITACION h
LEFT JOIN TIPO_HABITACION th ON h.TIPO_HABITACION_ID = th.TIPO_HABITACION_ID
ORDER BY h.NUMERO;