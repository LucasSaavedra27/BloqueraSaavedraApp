-- Agregar la columna 'cantidadminima' a la tabla 'productos' si no existe
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'productos' 
        AND column_name = 'cantidadminima'
    ) THEN
        ALTER TABLE productos ADD COLUMN cantidadminima INTEGER DEFAULT 0;
        RAISE NOTICE 'Columna cantidadminima agregada exitosamente';
    ELSE
        RAISE NOTICE 'La columna cantidadminima ya existe';
    END IF;
END $$;
