ALTER TABLE "LineaIngreso" ADD COLUMN "cantidadFallada" INTEGER NOT NULL DEFAULT 0;

ALTER TABLE "LineaIngreso" ADD CONSTRAINT "LineaIngreso_cantidadFallada_check"
  CHECK ("cantidadFallada" >= 0);
